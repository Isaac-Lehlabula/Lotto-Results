using LottoResults.Domain.Enums;

namespace LottoResults.Domain.Entities;

public class ResultIngestionLog
{
    public Guid Id { get; set; }
    public Guid ResultSourceId { get; set; }
    public DateTimeOffset StartedAt { get; set; }
    public DateTimeOffset? CompletedAt { get; set; }
    public IngestionStatus Status { get; set; } = IngestionStatus.Running;
    public int RecordsReceived { get; set; }
    public int RecordsInserted { get; set; }
    public string? ErrorMessage { get; set; }

    public ResultSource ResultSource { get; set; } = null!;
}
