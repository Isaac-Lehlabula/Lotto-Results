using LottoResults.Application.Common.Exceptions;
using LottoResults.Application.Common.Interfaces;
using LottoResults.Application.Notifications.Dtos;
using LottoResults.Domain.Entities;
using LottoResults.Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace LottoResults.Application.Notifications;

public class NotificationsService(IAppDbContext db) : INotificationsService
{
    public async Task SubscribeAsync(SubscribeRequest request, CancellationToken cancellationToken = default)
    {
        var game = await db.LotteryGames.FirstOrDefaultAsync(g => g.Code == request.GameCode, cancellationToken)
            ?? throw new NotFoundException($"Game '{request.GameCode}' was not found.");

        var notificationType = Enum.Parse<NotificationType>(request.NotificationType, ignoreCase: true);

        var existing = await db.NotificationSubscriptions.FirstOrDefaultAsync(
            s => s.AnonymousUserId == request.AnonymousUserId
                && s.LotteryGameId == game.Id
                && s.NotificationType == notificationType,
            cancellationToken);

        if (existing is not null)
        {
            existing.IsActive = true;
            existing.Endpoint = request.Endpoint;
        }
        else
        {
            db.NotificationSubscriptions.Add(new NotificationSubscription
            {
                Id = Guid.NewGuid(),
                AnonymousUserId = request.AnonymousUserId,
                LotteryGameId = game.Id,
                NotificationType = notificationType,
                Endpoint = request.Endpoint,
                IsActive = true,
                CreatedAt = DateTimeOffset.UtcNow,
            });
        }

        await db.SaveChangesAsync(cancellationToken);
    }

    public async Task<bool> UnsubscribeAsync(UnsubscribeRequest request, CancellationToken cancellationToken = default)
    {
        var game = await db.LotteryGames.FirstOrDefaultAsync(g => g.Code == request.GameCode, cancellationToken)
            ?? throw new NotFoundException($"Game '{request.GameCode}' was not found.");

        var notificationType = Enum.Parse<NotificationType>(request.NotificationType, ignoreCase: true);

        var existing = await db.NotificationSubscriptions.FirstOrDefaultAsync(
            s => s.AnonymousUserId == request.AnonymousUserId
                && s.LotteryGameId == game.Id
                && s.NotificationType == notificationType,
            cancellationToken);

        if (existing is null)
        {
            return false;
        }

        existing.IsActive = false;
        await db.SaveChangesAsync(cancellationToken);
        return true;
    }
}
