namespace LottoResults.Domain.Entities;

public class LotteryGame
{
    public Guid Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public string CountryCode { get; set; } = string.Empty;
    public string PrimaryColour { get; set; } = string.Empty;
    public string SecondaryColour { get; set; } = string.Empty;
    public int MainNumberCount { get; set; }
    public int MainNumberMin { get; set; }
    public int MainNumberMax { get; set; }
    public string? BonusLabel { get; set; }
    public int? BonusNumberMin { get; set; }
    public int? BonusNumberMax { get; set; }
    public string DrawSchedule { get; set; } = string.Empty;
    public string DrawTime { get; set; } = string.Empty;
    public string Currency { get; set; } = "ZAR";
    public bool IsActive { get; set; } = true;
    public int SortOrder { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }

    public ICollection<LotteryDraw> Draws { get; set; } = new List<LotteryDraw>();
}
