using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LottoResults.Infrastructure.Persistence.Configurations;

public class LotteryDrawConfiguration : IEntityTypeConfiguration<LotteryDraw>
{
    public void Configure(EntityTypeBuilder<LotteryDraw> builder)
    {
        builder.ToTable("lottery_draws");
        builder.HasKey(d => d.Id);
        builder.Property(d => d.Currency).HasMaxLength(3);
        builder.Property(d => d.ExternalId).HasMaxLength(100);
        builder.Property(d => d.JackpotAmount).HasColumnType("numeric(18,2)");
        builder.Property(d => d.RolloverAmount).HasColumnType("numeric(18,2)");

        builder.HasOne(d => d.LotteryGame)
            .WithMany(g => g.Draws)
            .HasForeignKey(d => d.LotteryGameId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(d => new { d.LotteryGameId, d.DrawDate }).IsUnique();
        builder.HasIndex(d => new { d.LotteryGameId, d.DrawNumber }).IsUnique();
    }
}
