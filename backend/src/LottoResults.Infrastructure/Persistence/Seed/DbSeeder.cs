using LottoResults.Application.Common;
using LottoResults.Domain.Entities;
using LottoResults.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace LottoResults.Infrastructure.Persistence.Seed;

public static class DbSeeder
{
    public static async Task SeedAsync(LottoResultsDbContext db, CancellationToken cancellationToken = default)
    {
        if (await db.LotteryGames.AnyAsync(cancellationToken))
        {
            return;
        }

        var now = DateTimeOffset.UtcNow;
        var source = new ResultSource
        {
            Id = Guid.NewGuid(),
            Name = "Seed Data Generator",
            SourceType = SourceType.Manual,
            IsActive = true,
            LastSuccessfulSyncAt = now,
            CreatedAt = now,
            UpdatedAt = now,
        };
        db.ResultSources.Add(source);

        foreach (var def in GameSeedDefinition.All)
        {
            var game = new LotteryGame
            {
                Id = Guid.NewGuid(),
                Code = def.Code,
                Name = def.Name,
                Description = def.Description,
                Country = def.Country,
                CountryCode = def.CountryCode,
                PrimaryColour = def.PrimaryColour,
                SecondaryColour = def.SecondaryColour,
                MainNumberCount = def.MainNumberCount,
                MainNumberMin = def.MainNumberMin,
                MainNumberMax = def.MainNumberMax,
                BonusLabel = def.BonusLabel,
                BonusNumberMin = def.BonusNumberMin,
                BonusNumberMax = def.BonusNumberMax,
                DrawSchedule = string.Join(",", def.DrawDays),
                DrawTime = def.DrawTime,
                Currency = "ZAR",
                IsActive = true,
                SortOrder = def.SortOrder,
                CreatedAt = now,
                UpdatedAt = now,
            };
            db.LotteryGames.Add(game);

            var drawDates = RecentDrawDates(def.DrawDays, def.DrawTime, DateTime.UtcNow, def.HistoryCount);

            for (var i = 0; i < drawDates.Count; i++)
            {
                var drawNumber = def.BaseDrawNumber - i;
                var rand = DeterministicRandom.Create(
                    DeterministicRandom.SeedFromString($"{def.Code}-{drawNumber}"));

                var mains = SeedNumberPicker.PickNumbers(rand, def.MainNumberCount, def.MainNumberMin, def.MainNumberMax);

                var draw = new LotteryDraw
                {
                    Id = Guid.NewGuid(),
                    LotteryGameId = game.Id,
                    DrawNumber = drawNumber,
                    DrawDate = DateOnly.FromDateTime(drawDates[i]),
                    Status = DrawStatus.Published,
                    Currency = "ZAR",
                    VerificationStatus = VerificationStatus.Verified,
                    CreatedAt = now,
                    UpdatedAt = now,
                };

                var jackpot = Math.Round(def.BaseJackpot * (0.8m + (decimal)rand() * 1.6m) / 10000m) * 10000m;
                draw.JackpotAmount = jackpot;

                var drawDateTime = ApplyTime(drawDates[i], def.DrawTime);
                draw.PublishedAt = new DateTimeOffset(drawDateTime.AddMinutes(12), TimeSpan.Zero);
                draw.VerifiedAt = new DateTimeOffset(drawDateTime.AddMinutes(20), TimeSpan.Zero);

                for (var pos = 0; pos < mains.Count; pos++)
                {
                    draw.Numbers.Add(new LotteryDrawNumber
                    {
                        Id = Guid.NewGuid(),
                        Number = mains[pos],
                        Position = pos + 1,
                        NumberType = NumberType.Main,
                    });
                }

                if (def.BonusNumberMin.HasValue && def.BonusNumberMax.HasValue)
                {
                    var bonusType = def.BonusLabel == "PowerBall" ? NumberType.PowerBall : NumberType.Bonus;
                    var bonus = (int)(rand() * (def.BonusNumberMax.Value - def.BonusNumberMin.Value + 1)) + def.BonusNumberMin.Value;
                    draw.Numbers.Add(new LotteryDrawNumber
                    {
                        Id = Guid.NewGuid(),
                        Number = bonus,
                        Position = mains.Count + 1,
                        NumberType = bonusType,
                    });
                }

                db.LotteryDraws.Add(draw);
            }
        }

        await db.SaveChangesAsync(cancellationToken);
    }

    private static DateTime ApplyTime(DateTime date, string drawTime)
    {
        var parts = drawTime.Split(':');
        return new DateTime(date.Year, date.Month, date.Day, int.Parse(parts[0]), int.Parse(parts[1]), 0, DateTimeKind.Utc);
    }

    private static List<DateTime> RecentDrawDates(DayOfWeek[] drawDays, string drawTime, DateTime nowUtc, int count)
    {
        var dates = new List<DateTime>();
        var cursor = nowUtc.Date;

        var todayIsDrawDay = drawDays.Contains(cursor.DayOfWeek);
        var todayDrawTime = ApplyTime(cursor, drawTime);
        if (!(todayIsDrawDay && nowUtc >= todayDrawTime))
        {
            cursor = cursor.AddDays(-1);
        }

        while (dates.Count < count)
        {
            if (drawDays.Contains(cursor.DayOfWeek))
            {
                dates.Add(cursor);
            }
            cursor = cursor.AddDays(-1);
        }

        return dates;
    }
}
