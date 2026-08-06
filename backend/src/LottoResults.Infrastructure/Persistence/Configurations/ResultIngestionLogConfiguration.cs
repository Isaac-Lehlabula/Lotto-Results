using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LottoResults.Infrastructure.Persistence.Configurations;

public class ResultIngestionLogConfiguration : IEntityTypeConfiguration<ResultIngestionLog>
{
    public void Configure(EntityTypeBuilder<ResultIngestionLog> builder)
    {
        builder.ToTable("result_ingestion_logs");
        builder.HasKey(l => l.Id);
        builder.Property(l => l.ErrorMessage).HasMaxLength(2000);

        builder.HasOne(l => l.ResultSource)
            .WithMany(s => s.IngestionLogs)
            .HasForeignKey(l => l.ResultSourceId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
