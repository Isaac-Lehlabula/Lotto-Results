using FluentValidation;

namespace LottoResults.Application.Results.Validators;

public class HistoryQueryValidator : AbstractValidator<HistoryQuery>
{
    public HistoryQueryValidator()
    {
        RuleFor(x => x.Page).GreaterThanOrEqualTo(1);
        RuleFor(x => x.PageSize).InclusiveBetween(1, 100);
        RuleFor(x => x.Year).InclusiveBetween(2000, 2100).When(x => x.Year.HasValue);
        RuleFor(x => x.Month).InclusiveBetween(1, 12).When(x => x.Month.HasValue);
        RuleFor(x => x.DrawNumber).GreaterThan(0).When(x => x.DrawNumber.HasValue);
        RuleFor(x => x.WinningNumber).GreaterThan(0).When(x => x.WinningNumber.HasValue);
        RuleFor(x => x.DateFrom)
            .LessThanOrEqualTo(x => x.DateTo!.Value)
            .When(x => x.DateFrom.HasValue && x.DateTo.HasValue)
            .WithMessage("dateFrom must be before or equal to dateTo.");
    }
}
