namespace LottoResults.Application.Results.Dtos;

public class DrawNumberDto
{
    public required int Number { get; init; }
    public required int Position { get; init; }
    public required string NumberType { get; init; }
}
