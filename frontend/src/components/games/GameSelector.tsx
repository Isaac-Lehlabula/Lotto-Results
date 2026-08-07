"use client";

import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import type { LotteryGame } from "@/types/lottery";

interface GameSelectorProps {
  games: LotteryGame[];
  selected: string;
  onSelect: (code: string) => void;
  className?: string;
}

export function GameSelector({
  games,
  selected,
  onSelect,
  className,
}: GameSelectorProps) {
  return (
    <div
      role="tablist"
      aria-label="Select a lottery game"
      className={cn(
        "flex gap-2 overflow-x-auto no-scrollbar scroll-px-4 px-4 py-1 sm:flex-wrap sm:overflow-visible sm:px-0",
        className
      )}
    >
      {games.map((game) => {
        const theme = getGameTheme(game.code);
        const isSelected = game.code === selected;
        return (
          <button
            key={game.code}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(game.code)}
            className={cn(
              "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isSelected
                ? cn(theme.accent, theme.onAccent, "border-transparent")
                : "border-border bg-surface text-foreground hover:bg-accent"
            )}
          >
            <span
              className={cn(
                "size-2 shrink-0 rounded-full",
                isSelected ? "bg-white/80" : theme.accent
              )}
              aria-hidden="true"
            />
            {game.shortName}
          </button>
        );
      })}
    </div>
  );
}
