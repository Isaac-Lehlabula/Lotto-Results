"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Flame, Snowflake, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import { countryFlag } from "@/lib/countries";
import { formatDrawDate } from "@/lib/format";
import { fetchHistory } from "@/lib/api/results";
import type { LotteryDraw, LotteryGame, NumberFrequency } from "@/types/lottery";
import { NumberBallGroup } from "./NumberBallGroup";

const PAGE_SIZE = 5;

interface GameResultAccordionProps {
  game: LotteryGame;
  initialDraws: LotteryDraw[];
  initialTotalPages: number;
  frequency: NumberFrequency | null;
}

export function GameResultAccordion({
  game,
  initialDraws,
  initialTotalPages,
  frequency,
}: GameResultAccordionProps) {
  const [expanded, setExpanded] = useState(false);
  const [draws, setDraws] = useState(initialDraws);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [loadingMore, setLoadingMore] = useState(false);

  const theme = getGameTheme(game.code);
  const [latest, ...history] = draws;

  async function handleShowMore() {
    if (loadingMore || page >= totalPages) return;
    setLoadingMore(true);
    try {
      const next = await fetchHistory({
        gameCode: game.code,
        page: page + 1,
        pageSize: PAGE_SIZE,
      });
      setDraws((prev) => [...prev, ...next.items]);
      setPage(next.page);
      setTotalPages(next.totalPages);
    } finally {
      setLoadingMore(false);
    }
  }

  if (!latest) return null;

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-accent/50 sm:px-5"
      >
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full text-lg",
            theme.softBg
          )}
          aria-hidden="true"
        >
          {countryFlag(game.countryCode)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold sm:text-base">{game.name}</span>
          <span className="block text-xs text-muted-foreground">
            {game.country} · Draw time: Today {game.drawTime}
          </span>
        </span>
        <span className="hidden shrink-0 overflow-hidden sm:block">
          <NumberBallGroup numbers={latest.numbers} game={game.code} size="compact" />
        </span>
        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
          {expanded ? "Close" : "Show more"}
          {expanded ? (
            <ChevronUp className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
          )}
        </span>
      </button>

      <div className="border-t px-4 py-3 sm:hidden">
        <NumberBallGroup numbers={latest.numbers} game={game.code} size="compact" />
      </div>

      {expanded && (
        <div className="flex flex-col divide-y border-t">
          {history.map((draw) => (
            <DrawRow key={draw.id} draw={draw} game={game} />
          ))}

          {page < totalPages && (
            <button
              type="button"
              onClick={handleShowMore}
              disabled={loadingMore}
              className="flex items-center justify-center gap-1.5 py-3 text-sm font-semibold text-primary hover:underline disabled:opacity-60"
            >
              {loadingMore && <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />}
              Load more results
              {!loadingMore && <ChevronDown className="size-3.5" aria-hidden="true" />}
            </button>
          )}

          {frequency && (
            <div className="flex flex-col gap-2 bg-surface-sunken px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-muted-foreground">
                Hot and cold numbers, based on the last {frequency.sampleSize} draws
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 font-semibold text-hot">
                    <Flame className="size-3.5" aria-hidden="true" />
                    Hot
                  </span>
                  {frequency.hot.map((n) => (
                    <NumberBadge key={`hot-${n}`} value={n} tone="hot" />
                  ))}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 font-semibold text-cold">
                    <Snowflake className="size-3.5" aria-hidden="true" />
                    Cold
                  </span>
                  {frequency.cold.map((n) => (
                    <NumberBadge key={`cold-${n}`} value={n} tone="cold" />
                  ))}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DrawRow({ draw, game }: { draw: LotteryDraw; game: LotteryGame }) {
  return (
    <Link
      href={`/results/${game.code}/${draw.drawDate}`}
      className="flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/40 sm:px-5"
    >
      <span className="min-w-0 flex-1 text-xs text-muted-foreground sm:text-sm">
        {formatDrawDate(draw.drawDate)}
      </span>
      <NumberBallGroup numbers={draw.numbers} game={game.code} size="compact" />
    </Link>
  );
}

function NumberBadge({ value, tone }: { value: number; tone: "hot" | "cold" }) {
  return (
    <span
      className={cn(
        "flex size-6 items-center justify-center rounded-full border text-[11px] font-bold tabular-nums",
        tone === "hot" ? "border-hot/40 text-hot" : "border-cold/40 text-cold"
      )}
    >
      {value}
    </span>
  );
}
