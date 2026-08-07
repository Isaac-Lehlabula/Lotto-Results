import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import { countryFlag } from "@/lib/countries";
import { fetchGames } from "@/lib/api/games";
import { fetchLatestDrawForGame } from "@/lib/api/results";
import { FeaturedResultCard } from "@/components/results/FeaturedResultCard";

interface GamePageParams {
  gameCode: string;
}

async function loadGame(gameCode: string) {
  const games = await fetchGames();
  return games.find((g) => g.code === gameCode);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<GamePageParams>;
}): Promise<Metadata> {
  const { gameCode } = await params;
  const game = await loadGame(gameCode);
  if (!game) return { title: "Game not found" };

  return {
    title: game.name,
    description: game.description,
    alternates: { canonical: `/games/${game.code}` },
  };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<GamePageParams>;
}) {
  const { gameCode } = await params;
  const game = await loadGame(gameCode);
  if (!game) notFound();

  const theme = getGameTheme(game.code);
  const latestDraw = await fetchLatestDrawForGame(game.code);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <header className="flex flex-col gap-3">
        <div className={cn("h-1.5 w-14 rounded-full", theme.accent)} aria-hidden="true" />
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold sm:text-3xl">{game.name}</h1>
          <span aria-hidden="true" className="text-2xl">
            {countryFlag(game.countryCode)}
          </span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">{game.country}</p>
        <p className="text-sm text-muted-foreground">{game.description}</p>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-card">
          <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", theme.softBg, theme.text)}>
            <Hash className="size-4" />
          </span>
          <div>
            <p className="text-sm font-bold">How to play</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Pick {game.mainNumberCount} numbers from {game.mainNumberRange[0]}–{game.mainNumberRange[1]}
              {game.bonusLabel && game.bonusNumberRange
                ? `, plus a ${game.bonusLabel} from ${game.bonusNumberRange[0]}–${game.bonusNumberRange[1]}.`
                : "."}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border bg-card p-4 shadow-card">
          <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", theme.softBg, theme.text)}>
            <Calendar className="size-4" />
          </span>
          <div>
            <p className="text-sm font-bold">Draw schedule</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {game.drawDays.join(", ")} at {game.drawTime}
            </p>
          </div>
        </div>
      </section>

      {latestDraw && (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
            Latest result
          </h2>
          <FeaturedResultCard
            draw={latestDraw}
            game={game}
            detailsHref={`/results/${game.code}/${latestDraw.drawDate}`}
          />
        </section>
      )}

      <Link
        href={`/history?game=${game.code}`}
        className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline"
      >
        View full {game.name} history
        <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}
