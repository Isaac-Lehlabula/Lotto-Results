using LottoResults.Domain.Enums;

namespace LottoResults.Domain.Entities;

public class ResultSource
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public SourceType SourceType { get; set; }
    public string? Endpoint { get; set; }
    public bool IsActive { get; set; } = true;
    public DateTimeOffset? LastSuccessfulSyncAt { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }

    public ICollection<ResultIngestionLog> IngestionLogs { get; set; } = new List<ResultIngestionLog>();
}
