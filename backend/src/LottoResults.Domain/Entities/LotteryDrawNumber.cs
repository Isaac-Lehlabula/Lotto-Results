using LottoResults.Domain.Enums;

namespace LottoResults.Domain.Entities;

public class LotteryDrawNumber
{
    public Guid Id { get; set; }
    public Guid LotteryDrawId { get; set; }
    public int Number { get; set; }
    public int Position { get; set; }
    public NumberType NumberType { get; set; }

    public LotteryDraw LotteryDraw { get; set; } = null!;
}
