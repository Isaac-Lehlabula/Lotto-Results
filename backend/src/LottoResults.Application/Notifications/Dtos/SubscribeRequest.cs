namespace LottoResults.Application.Notifications.Dtos;

public class SubscribeRequest
{
    public required string AnonymousUserId { get; init; }
    public required string GameCode { get; init; }
    public required string NotificationType { get; init; }
    public required string Endpoint { get; init; }
}
