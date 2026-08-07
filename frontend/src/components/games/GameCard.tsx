import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import { countryFlag } from "@/lib/countries";
import type { LotteryGame } from "@/types/lottery";

export function GameCard({ game }: { game: LotteryGame }) {
  const theme = getGameTheme(game.code);

  return (
    <Link
      href={`/games/${game.code}`}
      className="group flex flex-col gap-4 rounded-3xl border bg-card p-5 shadow-card transition-shadow hover:shadow-card-lg sm:p-6"
    >
      <div className={cn("h-1.5 w-12 rounded-full", theme.accent)} aria-hidden="true" />
      <div>
        <div className="flex items-center gap-1.5">
          <h2 className="text-lg font-extrabold">{game.name}</h2>
          <span aria-hidden="true">{countryFlag(game.countryCode)}</span>
        </div>
        <p className="text-xs font-medium text-muted-foreground">{game.country}</p>
        <p className="mt-1 text-sm text-muted-foreground">{game.description}</p>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {game.drawDays.map((day) => (
          <span
            key={day}
            className={cn(
              "rounded-full px-2.5 py-1 font-semibold",
              theme.softBg,
              theme.text
            )}
          >
            {day.slice(0, 3)}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t pt-4 text-sm font-semibold text-primary">
        View game
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
