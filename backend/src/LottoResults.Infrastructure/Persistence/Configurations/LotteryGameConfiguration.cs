using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LottoResults.Infrastructure.Persistence.Configurations;

public class LotteryGameConfiguration : IEntityTypeConfiguration<LotteryGame>
{
    public void Configure(EntityTypeBuilder<LotteryGame> builder)
    {
        builder.ToTable("lottery_games");
        builder.HasKey(g => g.Id);
        builder.Property(g => g.Code).HasMaxLength(50).IsRequired();
        builder.HasIndex(g => g.Code).IsUnique();
        builder.Property(g => g.Name).HasMaxLength(100).IsRequired();
        builder.Property(g => g.Description).HasMaxLength(500);
        builder.Property(g => g.Country).HasMaxLength(100);
        builder.Property(g => g.CountryCode).HasMaxLength(2);
        builder.Property(g => g.PrimaryColour).HasMaxLength(50);
        builder.Property(g => g.SecondaryColour).HasMaxLength(50);
        builder.Property(g => g.DrawSchedule).HasMaxLength(200);
        builder.Property(g => g.DrawTime).HasMaxLength(10);
        builder.Property(g => g.Currency).HasMaxLength(3);
    }
}
