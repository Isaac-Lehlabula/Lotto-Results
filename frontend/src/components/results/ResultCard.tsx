import Link from "next/link";
import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import { countryFlag } from "@/lib/countries";
import { formatDrawDateShort, formatJackpot } from "@/lib/format";
import type { LotteryDraw, LotteryGame } from "@/types/lottery";
import { NumberBallGroup } from "./NumberBallGroup";
import { DrawStatusBadge } from "./DrawStatusBadge";

interface ResultCardProps {
  draw: LotteryDraw;
  game: LotteryGame;
  href: string;
  className?: string;
}

export function ResultCard({ draw, game, href, className }: ResultCardProps) {
  const theme = getGameTheme(game.code);

  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-2xl border bg-card p-4 shadow-card transition-shadow hover:shadow-card-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn("size-2 shrink-0 rounded-full", theme.accent)}
            aria-hidden="true"
          />
          <span className="truncate text-sm font-bold">{game.name}</span>
          <span aria-hidden="true">{countryFlag(game.countryCode)}</span>
        </div>
        <DrawStatusBadge status={draw.status} />
      </div>

      <p className="mt-1 text-xs text-muted-foreground">
        {formatDrawDateShort(draw.drawDate)} · Draw #{draw.drawNumber}
      </p>

      <div className="mt-3 overflow-hidden">
        <NumberBallGroup numbers={draw.numbers} game={game.code} size="compact" />
      </div>

      {draw.jackpotAmount != null && (
        <p className="mt-3 text-sm font-bold tabular-nums">
          {formatJackpot(draw.jackpotAmount, draw.currency)}
          <span className="ml-1 text-xs font-medium text-muted-foreground">
            jackpot
          </span>
        </p>
      )}
    </Link>
  );
}
