using LottoResults.Application.Games.Dtos;

namespace LottoResults.Application.Games;

public interface IGamesService
{
    Task<IReadOnlyList<LotteryGameDto>> GetActiveGamesAsync(CancellationToken cancellationToken = default);
}
