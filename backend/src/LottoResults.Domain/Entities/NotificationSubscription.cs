using LottoResults.Domain.Enums;

namespace LottoResults.Domain.Entities;

public class NotificationSubscription
{
    public Guid Id { get; set; }
    public string? AnonymousUserId { get; set; }
    public string? UserId { get; set; }
    public Guid LotteryGameId { get; set; }
    public NotificationType NotificationType { get; set; }
    public string Endpoint { get; set; } = string.Empty;
    public DateTimeOffset CreatedAt { get; set; }
    public bool IsActive { get; set; } = true;

    public LotteryGame LotteryGame { get; set; } = null!;
}
