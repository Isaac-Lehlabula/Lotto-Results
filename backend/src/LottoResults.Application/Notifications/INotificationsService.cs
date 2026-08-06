using LottoResults.Application.Notifications.Dtos;

namespace LottoResults.Application.Notifications;

public interface INotificationsService
{
    Task SubscribeAsync(SubscribeRequest request, CancellationToken cancellationToken = default);

    Task<bool> UnsubscribeAsync(UnsubscribeRequest request, CancellationToken cancellationToken = default);
}
