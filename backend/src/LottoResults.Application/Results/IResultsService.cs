using LottoResults.Application.Common.Models;
using LottoResults.Application.Results.Dtos;

namespace LottoResults.Application.Results;

public interface IResultsService
{
    Task<IReadOnlyList<LotteryDrawDto>> GetLatestAsync(CancellationToken cancellationToken = default);

    Task<LotteryDrawDto?> GetLatestForGameAsync(string gameCode, CancellationToken cancellationToken = default);

    Task<PagedResult<LotteryDrawDto>> GetHistoryAsync(HistoryQuery query, CancellationToken cancellationToken = default);

    Task<LotteryDrawDto?> GetByDateAsync(string gameCode, DateOnly drawDate, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<UpcomingDrawDto>> GetUpcomingAsync(CancellationToken cancellationToken = default);

    Task<NumberFrequencyDto?> GetNumberFrequencyAsync(
        string gameCode,
        int sampleSize = 100,
        int take = 3,
        CancellationToken cancellationToken = default);
}
