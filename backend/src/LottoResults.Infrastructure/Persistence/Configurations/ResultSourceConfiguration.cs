using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LottoResults.Infrastructure.Persistence.Configurations;

public class ResultSourceConfiguration : IEntityTypeConfiguration<ResultSource>
{
    public void Configure(EntityTypeBuilder<ResultSource> builder)
    {
        builder.ToTable("result_sources");
        builder.HasKey(s => s.Id);
        builder.Property(s => s.Name).HasMaxLength(100).IsRequired();
        builder.Property(s => s.Endpoint).HasMaxLength(500);
    }
}
