using LottoResults.Application.Games;
using LottoResults.Application.Games.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace LottoResults.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class GamesController(IGamesService gamesService) : ControllerBase
{
    /// <summary>Returns every active lottery game, ordered for display.</summary>
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<LotteryGameDto>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<LotteryGameDto>>> GetAll(CancellationToken cancellationToken)
    {
        var games = await gamesService.GetActiveGamesAsync(cancellationToken);
        return Ok(games);
    }
}
