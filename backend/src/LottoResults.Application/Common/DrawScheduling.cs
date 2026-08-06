namespace LottoResults.Application.Common;

public static class DrawScheduling
{
    public static DayOfWeek[] ParseDrawDays(string schedule) =>
        schedule
            .Split(',', StringSplitOptions.RemoveEmptyEntries)
            .Select(Enum.Parse<DayOfWeek>)
            .ToArray();

    public static DateTimeOffset NextDrawDateTime(DayOfWeek[] drawDays, string drawTime, DateTimeOffset now)
    {
        var parts = drawTime.Split(':');
        var hour = int.Parse(parts[0]);
        var minute = int.Parse(parts[1]);

        var cursor = now.UtcDateTime.Date;
        for (var i = 0; i < 10; i++)
        {
            var day = cursor.AddDays(i);
            if (!drawDays.Contains(day.DayOfWeek))
            {
                continue;
            }

            var candidate = new DateTimeOffset(day.Year, day.Month, day.Day, hour, minute, 0, TimeSpan.Zero);
            if (candidate > now)
            {
                return candidate;
            }
        }

        return new DateTimeOffset(cursor, TimeSpan.Zero);
    }

    /// <summary>Finds the next date matching one of <paramref name="drawDays"/> strictly after <paramref name="lastDrawDate"/>.</summary>
    public static DateOnly NextDrawDateAfter(DayOfWeek[] drawDays, DateOnly lastDrawDate)
    {
        var cursor = lastDrawDate.AddDays(1);
        for (var i = 0; i < 8; i++)
        {
            if (drawDays.Contains(cursor.DayOfWeek))
            {
                return cursor;
            }
            cursor = cursor.AddDays(1);
        }

        return cursor;
    }
}
