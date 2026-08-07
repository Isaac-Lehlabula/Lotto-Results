"use client";

import { useMemo, useState } from "react";
import { GameResultAccordion } from "./GameResultAccordion";
import { CountryFilter, type CountryOption } from "@/components/games/CountryFilter";
import { EmptyState } from "@/components/shared/EmptyState";
import { Globe2 } from "lucide-react";
import type { LotteryGame, NumberFrequency } from "@/types/lottery";
import type { HistoryResult } from "@/lib/api/results";

export interface PopularGameEntry {
  game: LotteryGame;
  history: HistoryResult;
  frequency: NumberFrequency | null;
}

export function PopularGamesList({ entries }: { entries: PopularGameEntry[] }) {
  const [country, setCountry] = useState("");

  const countries = useMemo<CountryOption[]>(() => {
    const seen = new Map<string, string>();
    for (const { game } of entries) {
      if (!seen.has(game.countryCode)) {
        seen.set(game.countryCode, game.country);
      }
    }
    return Array.from(seen, ([code, name]) => ({ code, name }));
  }, [entries]);

  const filtered = country
    ? entries.filter(({ game }) => game.countryCode === country)
    : entries;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end">
        <CountryFilter countries={countries} value={country} onChange={setCountry} />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Globe2}
          title="No games for this country"
          description="Try a different country filter."
        />
      ) : (
        filtered.map(({ game, history, frequency }) => (
          <GameResultAccordion
            key={game.code}
            game={game}
            initialDraws={history.items}
            initialTotalPages={history.totalPages}
            frequency={frequency}
          />
        ))
      )}
    </div>
  );
}
