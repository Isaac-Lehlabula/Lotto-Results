import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import { formatJackpot } from "@/lib/format";
import type { LotteryGame, UpcomingDraw } from "@/types/lottery";
import { NotificationToggle } from "@/components/notifications/NotificationToggle";
import { Countdown } from "./Countdown";

interface UpcomingDrawCardProps {
  draw: UpcomingDraw;
  game: LotteryGame;
  className?: string;
}

export function UpcomingDrawCard({ draw, game, className }: UpcomingDrawCardProps) {
  const theme = getGameTheme(game.code);

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl border bg-card p-3.5 shadow-card",
        className
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold",
          theme.softBg,
          theme.text
        )}
        aria-hidden="true"
      >
        {game.shortName.slice(0, 2).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">{game.name}</p>
        <p className="text-xs text-muted-foreground">
          {formatJackpot(draw.estimatedJackpot, draw.currency)} est. jackpot
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <div className="text-right">
          <p className="text-xs font-semibold text-muted-foreground">Draws in</p>
          <Countdown target={draw.drawDate} className="text-sm font-bold tabular-nums" />
        </div>
        <NotificationToggle gameCode={game.code} gameName={game.name} />
      </div>
    </div>
  );
}
