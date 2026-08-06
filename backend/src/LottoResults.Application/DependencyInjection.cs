using FluentValidation;
using LottoResults.Application.Games;
using LottoResults.Application.Notifications;
using LottoResults.Application.Results;
using Microsoft.Extensions.DependencyInjection;

namespace LottoResults.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddValidatorsFromAssembly(typeof(DependencyInjection).Assembly);
        services.AddScoped<IGamesService, GamesService>();
        services.AddScoped<IResultsService, ResultsService>();
        services.AddScoped<INotificationsService, NotificationsService>();
        return services;
    }
}
