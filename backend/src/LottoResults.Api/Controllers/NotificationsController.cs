using FluentValidation;
using LottoResults.Application.Notifications;
using LottoResults.Application.Notifications.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace LottoResults.Api.Controllers;

[ApiController]
[Route("api/notifications")]
[Produces("application/json")]
public class NotificationsController(
    INotificationsService notificationsService,
    IValidator<SubscribeRequest> subscribeValidator,
    IValidator<UnsubscribeRequest> unsubscribeValidator) : ControllerBase
{
    /// <summary>Subscribes an anonymous user to notifications for a game.</summary>
    [HttpPost("subscribe")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Subscribe([FromBody] SubscribeRequest request, CancellationToken cancellationToken)
    {
        var validation = await subscribeValidator.ValidateAsync(request, cancellationToken);
        if (!validation.IsValid)
        {
            foreach (var error in validation.Errors)
            {
                ModelState.AddModelError(error.PropertyName, error.ErrorMessage);
            }
            return ValidationProblem(ModelState);
        }

        await notificationsService.SubscribeAsync(request, cancellationToken);
        return NoContent();
    }

    /// <summary>Unsubscribes an anonymous user from notifications for a game.</summary>
    [HttpDelete("unsubscribe")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Unsubscribe([FromBody] UnsubscribeRequest request, CancellationToken cancellationToken)
    {
        var validation = await unsubscribeValidator.ValidateAsync(request, cancellationToken);
        if (!validation.IsValid)
        {
            foreach (var error in validation.Errors)
            {
                ModelState.AddModelError(error.PropertyName, error.ErrorMessage);
            }
            return ValidationProblem(ModelState);
        }

        var found = await notificationsService.UnsubscribeAsync(request, cancellationToken);
        return found ? NoContent() : NotFound();
    }
}
