namespace LottoResults.Infrastructure.Persistence.Seed;

public class GameSeedDefinition
{
    public required string Code { get; init; }
    public required string Name { get; init; }
    public required string Description { get; init; }
    public required string Country { get; init; }
    public required string CountryCode { get; init; }
    public required string PrimaryColour { get; init; }
    public required string SecondaryColour { get; init; }
    public required int MainNumberCount { get; init; }
    public required int MainNumberMin { get; init; }
    public required int MainNumberMax { get; init; }
    public string? BonusLabel { get; init; }
    public int? BonusNumberMin { get; init; }
    public int? BonusNumberMax { get; init; }
    public required DayOfWeek[] DrawDays { get; init; }
    public required string DrawTime { get; init; }
    public required int SortOrder { get; init; }
    public required int BaseDrawNumber { get; init; }
    public required decimal BaseJackpot { get; init; }
    public required int HistoryCount { get; init; }

    private static readonly DayOfWeek[] EveryDay =
    [
        DayOfWeek.Monday, DayOfWeek.Tuesday, DayOfWeek.Wednesday, DayOfWeek.Thursday,
        DayOfWeek.Friday, DayOfWeek.Saturday, DayOfWeek.Sunday,
    ];

    public static readonly GameSeedDefinition[] All =
    [
        new()
        {
            Code = "uk-brunchtime",
            Name = "UK Brunchtime",
            Description = "UK49s-style draw: pick 6 numbers from 1-49 plus a bonus ball, every morning.",
            Country = "United Kingdom",
            CountryCode = "GB",
            PrimaryColour = "#D6A419",
            SecondaryColour = "#A87D0F",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 49,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 49,
            DrawDays = EveryDay,
            DrawTime = "11:00",
            SortOrder = 1,
            BaseDrawNumber = 3120,
            BaseJackpot = 45_000m,
            HistoryCount = 100,
        },
        new()
        {
            Code = "uk-lunchtime",
            Name = "UK 49's Lunchtime",
            Description = "UK49s-style draw: pick 6 numbers from 1-49 plus a bonus ball, every lunchtime.",
            Country = "United Kingdom",
            CountryCode = "GB",
            PrimaryColour = "#1D9BB0",
            SecondaryColour = "#146E7C",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 49,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 49,
            DrawDays = EveryDay,
            DrawTime = "13:00",
            SortOrder = 2,
            BaseDrawNumber = 3120,
            BaseJackpot = 60_000m,
            HistoryCount = 100,
        },
        new()
        {
            Code = "uk-drivetime",
            Name = "UK Drivetime",
            Description = "UK49s-style draw: pick 6 numbers from 1-49 plus a bonus ball, every drivetime.",
            Country = "United Kingdom",
            CountryCode = "GB",
            PrimaryColour = "#3A5BD9",
            SecondaryColour = "#2A41A6",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 49,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 49,
            DrawDays = EveryDay,
            DrawTime = "17:00",
            SortOrder = 3,
            BaseDrawNumber = 3120,
            BaseJackpot = 50_000m,
            HistoryCount = 100,
        },
        new()
        {
            Code = "uk-teatime",
            Name = "UK 49's Teatime",
            Description = "UK49s-style draw: pick 6 numbers from 1-49 plus a bonus ball, every teatime.",
            Country = "United Kingdom",
            CountryCode = "GB",
            PrimaryColour = "#E14F63",
            SecondaryColour = "#AE3547",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 49,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 49,
            DrawDays = EveryDay,
            DrawTime = "19:00",
            SortOrder = 4,
            BaseDrawNumber = 3120,
            BaseJackpot = 65_000m,
            HistoryCount = 100,
        },
        new()
        {
            Code = "lotto",
            Name = "Lotto",
            Description = "Pick 6 numbers from 1-52 for a chance at the jackpot.",
            Country = "South Africa",
            CountryCode = "ZA",
            PrimaryColour = "#3457D5",
            SecondaryColour = "#1E3A9E",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 52,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 52,
            DrawDays = [DayOfWeek.Wednesday, DayOfWeek.Saturday],
            DrawTime = "20:56",
            SortOrder = 5,
            BaseDrawNumber = 2540,
            BaseJackpot = 8_000_000m,
            HistoryCount = 60,
        },
        new()
        {
            Code = "lotto-plus-1",
            Name = "Lotto Plus 1",
            Description = "A second chance to win, drawn alongside Lotto.",
            Country = "South Africa",
            CountryCode = "ZA",
            PrimaryColour = "#7C3AED",
            SecondaryColour = "#5B21B6",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 52,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 52,
            DrawDays = [DayOfWeek.Wednesday, DayOfWeek.Saturday],
            DrawTime = "20:56",
            SortOrder = 6,
            BaseDrawNumber = 2540,
            BaseJackpot = 3_000_000m,
            HistoryCount = 60,
        },
        new()
        {
            Code = "lotto-plus-2",
            Name = "Lotto Plus 2",
            Description = "A third chance to win, drawn alongside Lotto.",
            Country = "South Africa",
            CountryCode = "ZA",
            PrimaryColour = "#D6249F",
            SecondaryColour = "#A11A78",
            MainNumberCount = 6,
            MainNumberMin = 1,
            MainNumberMax = 52,
            BonusLabel = "Bonus Ball",
            BonusNumberMin = 1,
            BonusNumberMax = 52,
            DrawDays = [DayOfWeek.Wednesday, DayOfWeek.Saturday],
            DrawTime = "20:56",
            SortOrder = 7,
            BaseDrawNumber = 2540,
            BaseJackpot = 2_000_000m,
            HistoryCount = 60,
        },
        new()
        {
            Code = "powerball",
            Name = "PowerBall",
            Description = "Pick 5 numbers from 1-50 plus a PowerBall from 1-20.",
            Country = "South Africa",
            CountryCode = "ZA",
            PrimaryColour = "#E5342B",
            SecondaryColour = "#B31E17",
            MainNumberCount = 5,
            MainNumberMin = 1,
            MainNumberMax = 50,
            BonusLabel = "PowerBall",
            BonusNumberMin = 1,
            BonusNumberMax = 20,
            DrawDays = [DayOfWeek.Tuesday, DayOfWeek.Friday],
            DrawTime = "21:00",
            SortOrder = 8,
            BaseDrawNumber = 1180,
            BaseJackpot = 20_000_000m,
            HistoryCount = 60,
        },
        new()
        {
            Code = "powerball-plus",
            Name = "PowerBall Plus",
            Description = "A second chance to win, drawn alongside PowerBall.",
            Country = "South Africa",
            CountryCode = "ZA",
            PrimaryColour = "#F0800F",
            SecondaryColour = "#B85F0A",
            MainNumberCount = 5,
            MainNumberMin = 1,
            MainNumberMax = 50,
            BonusLabel = "PowerBall",
            BonusNumberMin = 1,
            BonusNumberMax = 20,
            DrawDays = [DayOfWeek.Tuesday, DayOfWeek.Friday],
            DrawTime = "21:00",
            SortOrder = 9,
            BaseDrawNumber = 1180,
            BaseJackpot = 5_000_000m,
            HistoryCount = 60,
        },
        new()
        {
            Code = "daily-lotto",
            Name = "Daily Lotto",
            Description = "Pick 5 numbers from 1-36, drawn every day of the week.",
            Country = "South Africa",
            CountryCode = "ZA",
            PrimaryColour = "#12A150",
            SecondaryColour = "#0C7A3C",
            MainNumberCount = 5,
            MainNumberMin = 1,
            MainNumberMax = 36,
            BonusLabel = null,
            BonusNumberMin = null,
            BonusNumberMax = null,
            DrawDays = EveryDay,
            DrawTime = "21:00",
            SortOrder = 10,
            BaseDrawNumber = 4210,
            BaseJackpot = 300_000m,
            HistoryCount = 90,
        },
    ];
}
