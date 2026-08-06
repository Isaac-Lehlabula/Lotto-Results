using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LottoResults.Infrastructure.Persistence.Configurations;

public class NotificationSubscriptionConfiguration : IEntityTypeConfiguration<NotificationSubscription>
{
    public void Configure(EntityTypeBuilder<NotificationSubscription> builder)
    {
        builder.ToTable("notification_subscriptions");
        builder.HasKey(s => s.Id);
        builder.Property(s => s.AnonymousUserId).HasMaxLength(100);
        builder.Property(s => s.UserId).HasMaxLength(100);
        builder.Property(s => s.Endpoint).HasMaxLength(1000);

        builder.HasOne(s => s.LotteryGame)
            .WithMany()
            .HasForeignKey(s => s.LotteryGameId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(s => new { s.AnonymousUserId, s.LotteryGameId, s.NotificationType });
    }
}
