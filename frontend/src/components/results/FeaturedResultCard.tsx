import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import { countryFlag } from "@/lib/countries";
import { formatDrawDate } from "@/lib/format";
import type { LotteryDraw, LotteryGame } from "@/types/lottery";
import { NumberBallGroup } from "./NumberBallGroup";
import { JackpotDisplay } from "./JackpotDisplay";
import { DrawStatusBadge } from "./DrawStatusBadge";
import { TimeAgo } from "./TimeAgo";
import { ShareButton } from "./ShareButton";
import { NotificationToggle } from "@/components/notifications/NotificationToggle";

interface FeaturedResultCardProps {
  draw: LotteryDraw;
  game: LotteryGame;
  detailsHref: string;
  onPrevious?: () => void;
  onNext?: () => void;
  canGoPrevious?: boolean;
  canGoNext?: boolean;
  className?: string;
}

export function FeaturedResultCard({
  draw,
  game,
  detailsHref,
  onPrevious,
  onNext,
  canGoPrevious = true,
  canGoNext = true,
  className,
}: FeaturedResultCardProps) {
  const theme = getGameTheme(game.code);
  const summary = `${game.name} draw ${draw.drawNumber}, ${formatDrawDate(
    draw.drawDate
  )}. Winning numbers: ${draw.numbers.map((n) => n.number).join(", ")}.`;

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-3xl border bg-card shadow-card-lg",
        className
      )}
    >
      <div className={cn("h-1.5 w-full", theme.accent)} aria-hidden="true" />

      <div className="p-5 sm:p-7">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex size-2.5 shrink-0 rounded-full",
                  theme.accent
                )}
                aria-hidden="true"
              />
              <h2 className="truncate text-base font-bold sm:text-lg">
                {game.name}
              </h2>
              <span aria-hidden="true">{countryFlag(game.countryCode)}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatDrawDate(draw.drawDate)} · Draw #{draw.drawNumber}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {(onPrevious || onNext) && (
              <div className="mr-1 hidden items-center gap-1 sm:flex">
                <button
                  type="button"
                  onClick={onPrevious}
                  disabled={!canGoPrevious}
                  aria-label="Previous game"
                  className="flex size-8 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-30"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!canGoNext}
                  aria-label="Next game"
                  className="flex size-8 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-30"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}
            <DrawStatusBadge status={draw.status} />
          </div>
        </header>

        <div
          className="mt-6 flex justify-center sm:justify-start"
          aria-live="polite"
        >
          <span className="sr-only">{summary}</span>
          <NumberBallGroup
            numbers={draw.numbers}
            game={game.code}
            size="featured"
            aria-hidden="true"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t pt-5">
          <JackpotDisplay
            amount={draw.jackpotAmount}
            currency={draw.currency}
            size="lg"
          />
          <div className="flex flex-col items-end gap-1 text-right">
            {draw.publishedAt && (
              <p className="text-xs text-muted-foreground">
                Published <TimeAgo iso={draw.publishedAt} />
              </p>
            )}
            <Link
              href={detailsHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Full draw details
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <ShareButton
            title={`${game.name} results`}
            text={summary}
          />
          <NotificationToggle gameCode={game.code} gameName={game.name} />
        </div>
      </div>
    </article>
  );
}
