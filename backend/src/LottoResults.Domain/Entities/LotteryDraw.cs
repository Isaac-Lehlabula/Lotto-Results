using LottoResults.Domain.Enums;

namespace LottoResults.Domain.Entities;

public class LotteryDraw
{
    public Guid Id { get; set; }
    public Guid LotteryGameId { get; set; }
    public string? ExternalId { get; set; }
    public int DrawNumber { get; set; }
    public DateOnly DrawDate { get; set; }
    public DrawStatus Status { get; set; } = DrawStatus.Scheduled;
    public decimal? JackpotAmount { get; set; }
    public string Currency { get; set; } = "ZAR";
    public decimal? RolloverAmount { get; set; }
    public DateTimeOffset? PublishedAt { get; set; }
    public DateTimeOffset? VerifiedAt { get; set; }
    public VerificationStatus VerificationStatus { get; set; } = VerificationStatus.Unverified;
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }

    public LotteryGame LotteryGame { get; set; } = null!;
    public ICollection<LotteryDrawNumber> Numbers { get; set; } = new List<LotteryDrawNumber>();
}
