import { SearchX } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { ResultCard } from "@/components/results/ResultCard";
import type { LotteryDraw, LotteryGame } from "@/types/lottery";

interface HistoryResultListProps {
  draws: LotteryDraw[];
  games: LotteryGame[];
  total: number;
  hasFilters: boolean;
}

export function HistoryResultList({ draws, games, total, hasFilters }: HistoryResultListProps) {
  if (draws.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="No draws match your filters"
        description={
          hasFilters
            ? "Try widening your date range or clearing a filter."
            : "There's no history to show yet."
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        {total.toLocaleString()} {total === 1 ? "draw" : "draws"} found
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {draws.map((draw) => {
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
    </div>
  );
}
