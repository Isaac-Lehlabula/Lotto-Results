using LottoResults.Application.Common.Interfaces;
using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace LottoResults.Infrastructure.Persistence;

public class LottoResultsDbContext : DbContext, IAppDbContext
{
    public LottoResultsDbContext(DbContextOptions<LottoResultsDbContext> options)
        : base(options)
    {
    }

    public DbSet<LotteryGame> LotteryGames => Set<LotteryGame>();
    public DbSet<LotteryDraw> LotteryDraws => Set<LotteryDraw>();
    public DbSet<LotteryDrawNumber> LotteryDrawNumbers => Set<LotteryDrawNumber>();
    public DbSet<ResultSource> ResultSources => Set<ResultSource>();
    public DbSet<ResultIngestionLog> ResultIngestionLogs => Set<ResultIngestionLog>();
    public DbSet<NotificationSubscription> NotificationSubscriptions => Set<NotificationSubscription>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(LottoResultsDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}
