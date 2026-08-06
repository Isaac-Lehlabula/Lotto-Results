using LottoResults.Application.Results;
using LottoResults.Application.Results.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace LottoResults.Api.Controllers;

[ApiController]
[Route("api/upcoming-draws")]
[Produces("application/json")]
public class UpcomingDrawsController(IResultsService resultsService) : ControllerBase
{
    /// <summary>Returns the next scheduled draw for every active game with an estimated jackpot.</summary>
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<UpcomingDrawDto>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<UpcomingDrawDto>>> GetAll(CancellationToken cancellationToken)
    {
        var draws = await resultsService.GetUpcomingAsync(cancellationToken);
        return Ok(draws);
    }
}
