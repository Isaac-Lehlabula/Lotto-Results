using LottoResults.Application.Common.Interfaces;
using LottoResults.Application.Games.Dtos;
using Microsoft.EntityFrameworkCore;

namespace LottoResults.Application.Games;

public class GamesService(IAppDbContext db) : IGamesService
{
    public async Task<IReadOnlyList<LotteryGameDto>> GetActiveGamesAsync(CancellationToken cancellationToken = default)
    {
        return await db.LotteryGames
            .Where(g => g.IsActive)
            .OrderBy(g => g.SortOrder)
            .Select(g => new LotteryGameDto
            {
                Code = g.Code,
                Name = g.Name,
                Description = g.Description,
                Country = g.Country,
                CountryCode = g.CountryCode,
                PrimaryColour = g.PrimaryColour,
                SecondaryColour = g.SecondaryColour,
                MainNumberCount = g.MainNumberCount,
                MainNumberMin = g.MainNumberMin,
                MainNumberMax = g.MainNumberMax,
                BonusLabel = g.BonusLabel,
                BonusNumberMin = g.BonusNumberMin,
                BonusNumberMax = g.BonusNumberMax,
                DrawDays = g.DrawSchedule.Split(',', StringSplitOptions.RemoveEmptyEntries),
                DrawTime = g.DrawTime,
                Currency = g.Currency,
                SortOrder = g.SortOrder,
                IsActive = g.IsActive,
            })
            .ToListAsync(cancellationToken);
    }
}
