using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LottoResults.Infrastructure.Persistence.Configurations;

public class LotteryDrawNumberConfiguration : IEntityTypeConfiguration<LotteryDrawNumber>
{
    public void Configure(EntityTypeBuilder<LotteryDrawNumber> builder)
    {
        builder.ToTable("lottery_draw_numbers");
        builder.HasKey(n => n.Id);

        builder.HasOne(n => n.LotteryDraw)
            .WithMany(d => d.Numbers)
            .HasForeignKey(n => n.LotteryDrawId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(n => new { n.LotteryDrawId, n.Position }).IsUnique();
    }
}
