import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { fetchGames } from "@/lib/api/games";
import {
  fetchDrawByDate,
  fetchHistory,
  fetchUpcomingDraws,
} from "@/lib/api/results";
import { FeaturedResultCard } from "@/components/results/FeaturedResultCard";
import { DrawNavStrip } from "@/components/results/DrawNavStrip";
import { UpcomingDrawCard } from "@/components/upcoming/UpcomingDrawCard";
import { ResultCard } from "@/components/results/ResultCard";
import { formatDrawDate } from "@/lib/format";

interface DrawDetailsParams {
  gameCode: string;
  drawDate: string;
}

async function loadDraw(params: DrawDetailsParams) {
  const [games, draw] = await Promise.all([
    fetchGames(),
    fetchDrawByDate(params.gameCode, params.drawDate),
  ]);
  const game = games.find((g) => g.code === params.gameCode);
  return { game, draw };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<DrawDetailsParams>;
}): Promise<Metadata> {
  const resolved = await params;
  const { game, draw } = await loadDraw(resolved);

  if (!game || !draw) {
    return { title: "Draw not found" };
  }

  const title = `${game.name} Results — ${formatDrawDate(draw.drawDate)}`;
  const numbers = draw.numbers.map((n) => n.number).join(", ");
  const description = `${game.name} draw #${draw.drawNumber} on ${formatDrawDate(
    draw.drawDate
  )}. Winning numbers: ${numbers}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/results/${game.code}/${draw.drawDate}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function DrawDetailsPage({
  params,
}: {
  params: Promise<DrawDetailsParams>;
}) {
  const resolved = await params;
  const { game, draw } = await loadDraw(resolved);

  if (!game || !draw) {
    notFound();
  }

  const [upcomingDraws, recentHistory] = await Promise.all([
    fetchUpcomingDraws(),
    fetchHistory({ gameCode: game.code, page: 1, pageSize: 4 }),
  ]);

  const nextDraw = upcomingDraws.find((d) => d.gameCode === game.code);
  const relatedDraws = recentHistory.items.filter((d) => d.id !== draw.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: `${game.name} draw ${draw.drawNumber}`,
    description: `Official winning numbers for ${game.name} draw ${draw.drawNumber} on ${draw.drawDate}.`,
    datePublished: draw.publishedAt ?? draw.drawDate,
    variableMeasured: draw.numbers.map((n) => `${n.type}: ${n.number}`),
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Latest Results
        </Link>
        <span className="mx-1.5">/</span>
        <Link href={`/history?game=${game.code}`} className="hover:text-foreground">
          {game.name} History
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-foreground">{formatDrawDate(draw.drawDate)}</span>
      </nav>

      <FeaturedResultCard
        draw={draw}
        game={game}
        detailsHref={`/results/${game.code}/${draw.drawDate}`}
      />

      <DrawNavStrip
        gameCode={game.code}
        previousDrawDate={draw.previousDrawDate}
        nextDrawDate={draw.nextDrawDate}
      />

      {nextDraw && (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
            Next draw
          </h2>
          <UpcomingDrawCard draw={nextDraw} game={game} />
        </section>
      )}

      <section className="flex items-center gap-2.5 rounded-2xl border bg-surface-sunken px-4 py-3 text-sm text-muted-foreground">
        <ShieldCheck className="size-4 shrink-0 text-success" aria-hidden="true" />
        Data source: LuckyNumbersResults verified feed. Results are published once
        verified and may be subject to correction.
      </section>

      {relatedDraws.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
              Related {game.name} draws
            </h2>
            <Link
              href={`/history?game=${game.code}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Full history
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {relatedDraws.map((d) => (
              <ResultCard
                key={d.id}
                draw={d}
                game={game}
                href={`/results/${game.code}/${d.drawDate}`}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
