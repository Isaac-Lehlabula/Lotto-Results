namespace LottoResults.Application.Results.Dtos;

public class LotteryDrawDto
{
    public required string GameCode { get; init; }
    public required string GameName { get; init; }
    public required int DrawNumber { get; init; }
    public required DateOnly DrawDate { get; init; }
    public required string Status { get; init; }
    public decimal? JackpotAmount { get; init; }
    public required string Currency { get; init; }
    public decimal? RolloverAmount { get; init; }
    public required IReadOnlyList<DrawNumberDto> Numbers { get; init; }
    public DateTimeOffset? PublishedAt { get; init; }
    public DateTimeOffset? VerifiedAt { get; init; }
    public required string VerificationStatus { get; init; }
    public DateOnly? PreviousDrawDate { get; init; }
    public DateOnly? NextDrawDate { get; init; }
}
