using LottoResults.Application.Common;
using LottoResults.Application.Common.Interfaces;
using LottoResults.Application.Common.Models;
using LottoResults.Application.Results.Dtos;
using LottoResults.Domain.Entities;
using LottoResults.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace LottoResults.Application.Results;

public class ResultsService(IAppDbContext db) : IResultsService
{
    public async Task<IReadOnlyList<LotteryDrawDto>> GetLatestAsync(CancellationToken cancellationToken = default)
    {
        var latestIds = await db.LotteryDraws
            .Where(d => d.LotteryGame.IsActive)
            .GroupBy(d => d.LotteryGameId)
            .Select(g => g.OrderByDescending(d => d.DrawDate).ThenByDescending(d => d.DrawNumber).First().Id)
            .ToListAsync(cancellationToken);

        var draws = await ProjectedDraws(db)
            .Where(d => latestIds.Contains(d.Id))
            .ToListAsync(cancellationToken);

        return draws
            .OrderByDescending(d => d.PublishedAt)
            .Select(d => ToDto(d))
            .ToList();
    }

    public async Task<LotteryDrawDto?> GetLatestForGameAsync(string gameCode, CancellationToken cancellationToken = default)
    {
        var draw = await ProjectedDraws(db)
            .Where(d => d.GameCode == gameCode)
            .OrderByDescending(d => d.DrawDate)
            .ThenByDescending(d => d.DrawNumber)
            .FirstOrDefaultAsync(cancellationToken);

        return draw is null ? null : ToDto(draw);
    }

    public async Task<PagedResult<LotteryDrawDto>> GetHistoryAsync(HistoryQuery query, CancellationToken cancellationToken = default)
    {
        var filtered = ProjectedDraws(db).AsQueryable();

        if (!string.IsNullOrWhiteSpace(query.GameCode))
        {
            filtered = filtered.Where(d => d.GameCode == query.GameCode);
        }

        if (query.DateFrom.HasValue)
        {
            filtered = filtered.Where(d => d.DrawDate >= query.DateFrom.Value);
        }

        if (query.DateTo.HasValue)
        {
            filtered = filtered.Where(d => d.DrawDate <= query.DateTo.Value);
        }

        if (query.Year.HasValue)
        {
            filtered = filtered.Where(d => d.DrawDate.Year == query.Year.Value);
        }

        if (query.Month.HasValue)
        {
            filtered = filtered.Where(d => d.DrawDate.Month == query.Month.Value);
        }

        if (query.DrawNumber.HasValue)
        {
            filtered = filtered.Where(d => d.DrawNumber == query.DrawNumber.Value);
        }

        if (query.WinningNumber.HasValue)
        {
            filtered = filtered.Where(d => d.Numbers.Any(n => n.Number == query.WinningNumber.Value));
        }

        var total = await filtered.CountAsync(cancellationToken);

        var items = await filtered
            .OrderByDescending(d => d.DrawDate)
            .ThenByDescending(d => d.DrawNumber)
            .Skip((query.Page - 1) * query.PageSize)
            .Take(query.PageSize)
            .ToListAsync(cancellationToken);

        return new PagedResult<LotteryDrawDto>
        {
            Items = items.Select(d => ToDto(d)).ToList(),
            Total = total,
            Page = query.Page,
            PageSize = query.PageSize,
        };
    }

    public async Task<LotteryDrawDto?> GetByDateAsync(string gameCode, DateOnly drawDate, CancellationToken cancellationToken = default)
    {
        var draw = await ProjectedDraws(db)
            .Where(d => d.GameCode == gameCode && d.DrawDate == drawDate)
            .FirstOrDefaultAsync(cancellationToken);

        if (draw is null)
        {
            return null;
        }

        var previousDate = await db.LotteryDraws
            .Where(d => d.LotteryGame.Code == gameCode && d.DrawDate < drawDate)
            .OrderByDescending(d => d.DrawDate)
            .Select(d => (DateOnly?)d.DrawDate)
            .FirstOrDefaultAsync(cancellationToken);

        var nextDate = await db.LotteryDraws
            .Where(d => d.LotteryGame.Code == gameCode && d.DrawDate > drawDate)
            .OrderBy(d => d.DrawDate)
            .Select(d => (DateOnly?)d.DrawDate)
            .FirstOrDefaultAsync(cancellationToken);

        return ToDto(draw, previousDate, nextDate);
    }

    public async Task<IReadOnlyList<UpcomingDrawDto>> GetUpcomingAsync(CancellationToken cancellationToken = default)
    {
        var games = await db.LotteryGames
            .Where(g => g.IsActive)
            .OrderBy(g => g.SortOrder)
            .ToListAsync(cancellationToken);

        var now = DateTimeOffset.UtcNow;
        var result = new List<UpcomingDrawDto>();

        foreach (var game in games)
        {
            var lastDraw = await db.LotteryDraws
                .Where(d => d.LotteryGameId == game.Id)
                .OrderByDescending(d => d.DrawDate)
                .FirstOrDefaultAsync(cancellationToken);

            var drawDays = DrawScheduling.ParseDrawDays(game.DrawSchedule);
            var nextDrawDateTime = DrawScheduling.NextDrawDateTime(drawDays, game.DrawTime, now);

            var lastJackpot = lastDraw?.JackpotAmount ?? 0m;
            var rand = DeterministicRandom.Create(
                DeterministicRandom.SeedFromString($"{game.Code}-upcoming-{nextDrawDateTime:yyyy-MM-dd}"));
            var estimated = Math.Round(lastJackpot * (1 + (decimal)rand() * 0.35m) / 10000m) * 10000m;

            result.Add(new UpcomingDrawDto
            {
                GameCode = game.Code,
                GameName = game.Name,
                DrawNumber = (lastDraw?.DrawNumber ?? 0) + 1,
                DrawDate = nextDrawDateTime,
                EstimatedJackpot = estimated,
                Currency = game.Currency,
            });
        }

        return result.OrderBy(d => d.DrawDate).ToList();
    }

    public async Task<NumberFrequencyDto?> GetNumberFrequencyAsync(
        string gameCode,
        int sampleSize = 100,
        int take = 3,
        CancellationToken cancellationToken = default)
    {
        var game = await db.LotteryGames.FirstOrDefaultAsync(g => g.Code == gameCode, cancellationToken);
        if (game is null)
        {
            return null;
        }

        var recentDrawIds = await db.LotteryDraws
            .Where(d => d.LotteryGameId == game.Id)
            .OrderByDescending(d => d.DrawDate)
            .Take(sampleSize)
            .Select(d => d.Id)
            .ToListAsync(cancellationToken);

        var counts = await db.LotteryDrawNumbers
            .Where(n => recentDrawIds.Contains(n.LotteryDrawId) && n.NumberType == NumberType.Main)
            .GroupBy(n => n.Number)
            .Select(g => new { Number = g.Key, Count = g.Count() })
            .ToListAsync(cancellationToken);

        var countMap = counts.ToDictionary(c => c.Number, c => c.Count);
        var frequencies = Enumerable
            .Range(game.MainNumberMin, game.MainNumberMax - game.MainNumberMin + 1)
            .Select(n => (Number: n, Count: countMap.GetValueOrDefault(n, 0)))
            .ToList();

        var hot = frequencies
            .OrderByDescending(f => f.Count)
            .ThenBy(f => f.Number)
            .Take(take)
            .Select(f => f.Number)
            .ToList();

        var cold = frequencies
            .OrderBy(f => f.Count)
            .ThenBy(f => f.Number)
            .Take(take)
            .Select(f => f.Number)
            .ToList();

        return new NumberFrequencyDto
        {
            GameCode = game.Code,
            SampleSize = recentDrawIds.Count,
            Hot = hot,
            Cold = cold,
        };
    }

    private static IQueryable<ProjectedDraw> ProjectedDraws(IAppDbContext db) =>
        db.LotteryDraws.Select(d => new ProjectedDraw
        {
            Id = d.Id,
            GameCode = d.LotteryGame.Code,
            GameName = d.LotteryGame.Name,
            DrawNumber = d.DrawNumber,
            DrawDate = d.DrawDate,
            Status = d.Status,
            JackpotAmount = d.JackpotAmount,
            Currency = d.Currency,
            RolloverAmount = d.RolloverAmount,
            PublishedAt = d.PublishedAt,
            VerifiedAt = d.VerifiedAt,
            VerificationStatus = d.VerificationStatus,
            Numbers = d.Numbers.OrderBy(n => n.Position).ToList(),
        });

    private static LotteryDrawDto ToDto(ProjectedDraw d, DateOnly? previousDrawDate = null, DateOnly? nextDrawDate = null) => new()
    {
        GameCode = d.GameCode,
        GameName = d.GameName,
        DrawNumber = d.DrawNumber,
        DrawDate = d.DrawDate,
        Status = d.Status.ToString(),
        JackpotAmount = d.JackpotAmount,
        Currency = d.Currency,
        RolloverAmount = d.RolloverAmount,
        PublishedAt = d.PublishedAt,
        VerifiedAt = d.VerifiedAt,
        VerificationStatus = d.VerificationStatus.ToString(),
        PreviousDrawDate = previousDrawDate,
        NextDrawDate = nextDrawDate,
        Numbers = d.Numbers
            .Select(n => new DrawNumberDto
            {
                Number = n.Number,
                Position = n.Position,
                NumberType = n.NumberType.ToString(),
            })
            .ToList(),
    };

    private class ProjectedDraw
    {
        public Guid Id { get; init; }
        public required string GameCode { get; init; }
        public required string GameName { get; init; }
        public int DrawNumber { get; init; }
        public DateOnly DrawDate { get; init; }
        public Domain.Enums.DrawStatus Status { get; init; }
        public decimal? JackpotAmount { get; init; }
        public required string Currency { get; init; }
        public decimal? RolloverAmount { get; init; }
        public DateTimeOffset? PublishedAt { get; init; }
        public DateTimeOffset? VerifiedAt { get; init; }
        public Domain.Enums.VerificationStatus VerificationStatus { get; init; }
        public required List<LotteryDrawNumber> Numbers { get; init; }
    }
}
