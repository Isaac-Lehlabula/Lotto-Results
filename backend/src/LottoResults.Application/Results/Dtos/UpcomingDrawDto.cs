namespace LottoResults.Application.Results.Dtos;

public class UpcomingDrawDto
{
    public required string GameCode { get; init; }
    public required string GameName { get; init; }
    public required int DrawNumber { get; init; }
    public required DateTimeOffset DrawDate { get; init; }
    public decimal? EstimatedJackpot { get; init; }
    public required string Currency { get; init; }
}
