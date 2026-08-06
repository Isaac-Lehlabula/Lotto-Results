using FluentValidation;
using LottoResults.Application.Common.Models;
using LottoResults.Application.Results;
using LottoResults.Application.Results.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace LottoResults.Api.Controllers;

[ApiController]
[Route("api/results")]
[Produces("application/json")]
public class ResultsController(IResultsService resultsService, IValidator<HistoryQuery> historyValidator)
    : ControllerBase
{
    /// <summary>Returns the most recent published draw for every active game.</summary>
    [HttpGet("latest")]
    [ProducesResponseType<IReadOnlyList<LotteryDrawDto>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<LotteryDrawDto>>> GetLatest(CancellationToken cancellationToken)
    {
        var draws = await resultsService.GetLatestAsync(cancellationToken);
        return Ok(draws);
    }

    /// <summary>Returns the most recent published draw for a single game.</summary>
    [HttpGet("latest/{gameCode}")]
    [ProducesResponseType<LotteryDrawDto>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<LotteryDrawDto>> GetLatestForGame(string gameCode, CancellationToken cancellationToken)
    {
        var draw = await resultsService.GetLatestForGameAsync(gameCode, cancellationToken);
        return draw is null ? NotFound() : Ok(draw);
    }

    /// <summary>Searches historical draws with optional filters and pagination.</summary>
    [HttpGet("history")]
    [ProducesResponseType<PagedResult<LotteryDrawDto>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<PagedResult<LotteryDrawDto>>> GetHistory(
        [FromQuery] HistoryRequest request,
        CancellationToken cancellationToken)
    {
        var query = new HistoryQuery
        {
            GameCode = request.GameCode,
            DateFrom = request.DateFrom,
            DateTo = request.DateTo,
            Year = request.Year,
            Month = request.Month,
            DrawNumber = request.DrawNumber,
            WinningNumber = request.WinningNumber,
            Page = request.Page,
            PageSize = request.PageSize,
        };

        var validation = await historyValidator.ValidateAsync(query, cancellationToken);
        if (!validation.IsValid)
        {
            foreach (var error in validation.Errors)
            {
                ModelState.AddModelError(error.PropertyName, error.ErrorMessage);
            }
            return ValidationProblem(ModelState);
        }

        var result = await resultsService.GetHistoryAsync(query, cancellationToken);
        return Ok(result);
    }

    /// <summary>Returns hot (most frequent) and cold (least frequent) main numbers for a game, based on its most recent draws.</summary>
    [HttpGet("{gameCode}/number-frequency")]
    [ProducesResponseType<NumberFrequencyDto>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<NumberFrequencyDto>> GetNumberFrequency(
        string gameCode,
        [FromQuery] int sampleSize = 100,
        [FromQuery] int take = 3,
        CancellationToken cancellationToken = default)
    {
        var frequency = await resultsService.GetNumberFrequencyAsync(gameCode, sampleSize, take, cancellationToken);
        return frequency is null ? NotFound() : Ok(frequency);
    }

    /// <summary>Returns a specific draw for a game by its draw date (yyyy-MM-dd).</summary>
    [HttpGet("{gameCode}/{drawDate}")]
    [ProducesResponseType<LotteryDrawDto>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<LotteryDrawDto>> GetByDate(string gameCode, DateOnly drawDate, CancellationToken cancellationToken)
    {
        var draw = await resultsService.GetByDateAsync(gameCode, drawDate, cancellationToken);
        return draw is null ? NotFound() : Ok(draw);
    }
}
