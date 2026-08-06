namespace LottoResults.Application.Notifications.Dtos;

public class UnsubscribeRequest
{
    public required string AnonymousUserId { get; init; }
    public required string GameCode { get; init; }
    public required string NotificationType { get; init; }
}
