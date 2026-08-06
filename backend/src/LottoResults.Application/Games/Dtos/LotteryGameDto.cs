namespace LottoResults.Application.Games.Dtos;

public class LotteryGameDto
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
    public required string[] DrawDays { get; init; }
    public required string DrawTime { get; init; }
    public required string Currency { get; init; }
    public required int SortOrder { get; init; }
    public required bool IsActive { get; init; }
}
