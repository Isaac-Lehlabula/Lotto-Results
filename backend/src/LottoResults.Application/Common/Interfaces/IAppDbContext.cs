using LottoResults.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace LottoResults.Application.Common.Interfaces;

public interface IAppDbContext
{
    DbSet<LotteryGame> LotteryGames { get; }
    DbSet<LotteryDraw> LotteryDraws { get; }
    DbSet<LotteryDrawNumber> LotteryDrawNumbers { get; }
    DbSet<ResultSource> ResultSources { get; }
    DbSet<ResultIngestionLog> ResultIngestionLogs { get; }
    DbSet<NotificationSubscription> NotificationSubscriptions { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
