"use client";

import { useMemo, useState } from "react";
import { GameCard } from "./GameCard";
import { CountryFilter, type CountryOption } from "./CountryFilter";
import { EmptyState } from "@/components/shared/EmptyState";
import { Globe2 } from "lucide-react";
import type { LotteryGame } from "@/types/lottery";

export function GamesGrid({ games }: { games: LotteryGame[] }) {
  const [country, setCountry] = useState("");

  const countries = useMemo<CountryOption[]>(() => {
    const seen = new Map<string, string>();
    for (const game of games) {
      if (!seen.has(game.countryCode)) {
        seen.set(game.countryCode, game.country);
      }
    }
    return Array.from(seen, ([code, name]) => ({ code, name }));
  }, [games]);

  const filteredGames = country
    ? games.filter((g) => g.countryCode === country)
    : games;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <CountryFilter countries={countries} value={country} onChange={setCountry} />
      </div>

      {filteredGames.length === 0 ? (
        <EmptyState
          icon={Globe2}
          title="No games for this country"
          description="Try a different country filter."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => (
            <GameCard key={game.code} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
