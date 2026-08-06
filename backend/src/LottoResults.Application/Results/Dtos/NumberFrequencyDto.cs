namespace LottoResults.Application.Results.Dtos;

public class NumberFrequencyDto
{
    public required string GameCode { get; init; }
    public required int SampleSize { get; init; }
    public required IReadOnlyList<int> Hot { get; init; }
    public required IReadOnlyList<int> Cold { get; init; }
}
