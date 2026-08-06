using FluentValidation;
using LottoResults.Application.Notifications.Dtos;
using LottoResults.Domain.Enums;

namespace LottoResults.Application.Notifications.Validators;

public class SubscribeRequestValidator : AbstractValidator<SubscribeRequest>
{
    public SubscribeRequestValidator()
    {
        RuleFor(x => x.AnonymousUserId).NotEmpty().MaximumLength(100);
        RuleFor(x => x.GameCode).NotEmpty().MaximumLength(50);
        RuleFor(x => x.Endpoint).NotEmpty().MaximumLength(1000);
        RuleFor(x => x.NotificationType)
            .Must(t => Enum.TryParse<NotificationType>(t, ignoreCase: true, out _))
            .WithMessage("notificationType must be one of: NewResultPublished, JackpotMilestone, UpcomingDrawReminder, ResultCorrected.");
    }
}
