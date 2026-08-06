namespace LottoResults.Application.Results;

public class HistoryQuery
{
    public string? GameCode { get; init; }
    public DateOnly? DateFrom { get; init; }
    public DateOnly? DateTo { get; init; }
    public int? Year { get; init; }
    public int? Month { get; init; }
    public int? DrawNumber { get; init; }
    public int? WinningNumber { get; init; }
    public int Page { get; init; } = 1;
    public int PageSize { get; init; } = 12;
}
