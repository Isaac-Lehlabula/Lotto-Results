import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { fetchGames } from "@/lib/api/games";
import { fetchHistory } from "@/lib/api/results";
import { GameCard } from "@/components/games/GameCard";
import { ResultCard } from "@/components/results/ResultCard";
import { EmptyState } from "@/components/shared/EmptyState";

export const metadata: Metadata = {
  title: "Search",
  description: "Search lottery games, draw numbers, and winning numbers.",
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  if (!query) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon={SearchX}
          title="Search LuckyNumbersResults"
          description="Try a game name, a country, a draw number, or a winning number."
        />
      </div>
    );
  }

  const games = await fetchGames();
  const lowerQuery = query.toLowerCase();
  const matchingGames = games.filter(
    (g) =>
      g.name.toLowerCase().includes(lowerQuery) ||
      g.country.toLowerCase().includes(lowerQuery) ||
      g.description.toLowerCase().includes(lowerQuery)
  );

  const asNumber = /^\d+$/.test(query) ? Number(query) : undefined;

  const [byWinningNumber, byDrawNumber] = asNumber
    ? await Promise.all([
        fetchHistory({ winningNumber: asNumber, page: 1, pageSize: 12 }),
        fetchHistory({ drawNumber: asNumber, page: 1, pageSize: 12 }),
      ])
    : [null, null];

  const hasResults =
    matchingGames.length > 0 ||
    (byWinningNumber?.items.length ?? 0) > 0 ||
    (byDrawNumber?.items.length ?? 0) > 0;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          Search results for &ldquo;{query}&rdquo;
        </h1>
      </div>

      {!hasResults && (
        <EmptyState
          icon={SearchX}
          title="No matches found"
          description="Try a different game name, country, draw number, or winning number."
        />
      )}

      {matchingGames.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-extrabold">Games</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchingGames.map((game) => (
              <GameCard key={game.code} game={game} />
            ))}
          </div>
        </section>
      )}

      {byWinningNumber && byWinningNumber.items.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-extrabold">Draws with winning number {asNumber}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {byWinningNumber.items.map((draw) => {
              const game = games.find((g) => g.code === draw.gameCode);
              if (!game) return null;
              return (
                <ResultCard
                  key={draw.id}
                  draw={draw}
                  game={game}
                  href={`/results/${game.code}/${draw.drawDate}`}
                />
              );
            })}
          </div>
        </section>
      )}

      {byDrawNumber && byDrawNumber.items.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-extrabold">Draw #{asNumber}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {byDrawNumber.items.map((draw) => {
              const game = games.find((g) => g.code === draw.gameCode);
              if (!game) return null;
              return (
                <ResultCard
                  key={draw.id}
                  draw={draw}
                  game={game}
                  href={`/results/${game.code}/${draw.drawDate}`}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
