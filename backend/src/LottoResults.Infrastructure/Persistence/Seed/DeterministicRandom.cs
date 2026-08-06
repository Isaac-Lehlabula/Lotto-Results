namespace LottoResults.Infrastructure.Persistence.Seed;

/// <summary>Seed-only helper built on top of <see cref="LottoResults.Application.Common.DeterministicRandom"/>.</summary>
public static class SeedNumberPicker
{
    public static List<int> PickNumbers(Func<double> rand, int count, int min, int max)
    {
        var pool = Enumerable.Range(min, max - min + 1).ToList();
        var picked = new List<int>(count);
        for (var i = 0; i < count; i++)
        {
            var idx = (int)(rand() * pool.Count);
            picked.Add(pool[idx]);
            pool.RemoveAt(idx);
        }
        picked.Sort();
        return picked;
    }
}
