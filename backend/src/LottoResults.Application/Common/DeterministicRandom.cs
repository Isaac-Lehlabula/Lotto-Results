namespace LottoResults.Application.Common;

/// <summary>Mulberry32 PRNG, used to derive a stable estimated jackpot bump for upcoming draws.</summary>
public static class DeterministicRandom
{
    public static Func<double> Create(int seed)
    {
        uint a = unchecked((uint)seed);
        return () =>
        {
            a = unchecked(a + 0x6D2B79F5);
            uint t = a;
            t = unchecked((t ^ (t >> 15)) * (t | 1));
            t ^= unchecked(t + (t ^ (t >> 7)) * (t | 61));
            return ((t ^ (t >> 14)) >> 0) / 4294967296.0;
        };
    }

    public static int SeedFromString(string input)
    {
        int hash = 0;
        foreach (var c in input)
        {
            hash = unchecked(31 * hash + c);
        }
        return hash;
    }
}
