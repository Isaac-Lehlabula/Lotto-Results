"use client";

import { useMemo, useState } from "react";
import { GameSelector } from "@/components/games/GameSelector";
import { FeaturedResultCard } from "./FeaturedResultCard";
import type { LotteryDraw, LotteryGame } from "@/types/lottery";

interface LatestResultExplorerProps {
  games: LotteryGame[];
  draws: LotteryDraw[];
  defaultGameCode: string;
}

export function LatestResultExplorer({
  games,
  draws,
  defaultGameCode,
}: LatestResultExplorerProps) {
  const [selected, setSelected] = useState(defaultGameCode);

  const sortedGames = useMemo(
    () => [...games].sort((a, b) => a.sortOrder - b.sortOrder),
    [games]
  );

  const index = sortedGames.findIndex((g) => g.code === selected);
  const game = sortedGames[index] ?? sortedGames[0];
  const draw = draws.find((d) => d.gameCode === game.code);

  if (!draw) return null;

  function goTo(offset: number) {
    const nextIndex =
      (index + offset + sortedGames.length) % sortedGames.length;
    setSelected(sortedGames[nextIndex].code);
  }

  return (
    <div className="flex flex-col gap-4">
      <GameSelector
        games={sortedGames}
        selected={game.code}
        onSelect={setSelected}
      />
      <FeaturedResultCard
        draw={draw}
        game={game}
        detailsHref={`/results/${game.code}/${draw.drawDate}`}
        onPrevious={() => goTo(-1)}
        onNext={() => goTo(1)}
      />
    </div>
  );
}
