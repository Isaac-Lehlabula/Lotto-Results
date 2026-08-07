export const revalidate = 60;

import { fetchGames } from "@/lib/api/games";
import {
  fetchHistory,
  fetchLatestDraws,
  fetchNumberFrequency,
  fetchUpcomingDraws,
} from "@/lib/api/results";
import { LatestResultExplorer } from "@/components/results/LatestResultExplorer";
import { PopularGamesList } from "@/components/results/PopularGamesList";
import { UpcomingDrawCard } from "@/components/upcoming/UpcomingDrawCard";
import { GrandmasNumbersPromotion } from "@/components/promotions/GrandmasNumbersPromotion";

const ACCORDION_PAGE_SIZE = 5;

export default async function HomePage() {
  const [GAMES, latestDraws, upcomingDraws] = await Promise.all([
    fetchGames(),
    fetchLatestDraws(),
    fetchUpcomingDraws(),
  ]);
  const defaultGameCode = latestDraws[0]?.gameCode ?? GAMES[0].code;

  const popularGames = await Promise.all(
    GAMES.map(async (game) => {
      const [history, frequency] = await Promise.all([
        fetchHistory({ gameCode: game.code, page: 1, pageSize: ACCORDION_PAGE_SIZE }),
        fetchNumberFrequency(game.code),
      ]);
      return { game, history, frequency };
    })
  );

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:gap-12">
      <section aria-labelledby="latest-heading" className="flex flex-col gap-4">
        <h1 id="latest-heading" className="sr-only">
          Latest lottery results
        </h1>
        <LatestResultExplorer
          games={GAMES}
          draws={latestDraws}
          defaultGameCode={defaultGameCode}
        />
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-8">
        <div className="flex flex-col gap-10">
          <section aria-labelledby="popular-heading" className="flex flex-col gap-4">
            <h2 id="popular-heading" className="text-lg font-extrabold sm:text-xl">
              Popular
            </h2>
            <PopularGamesList entries={popularGames} />
          </section>

          <section className="sm:hidden">
            <GrandmasNumbersPromotion variant="banner" />
          </section>
        </div>

        <aside className="flex flex-col gap-6">
          <section aria-labelledby="upcoming-heading" className="flex flex-col gap-3">
            <h2 id="upcoming-heading" className="text-lg font-extrabold sm:text-xl">
              Upcoming draws
            </h2>
            <div className="flex flex-col gap-2.5">
              {upcomingDraws.map((draw) => {
                const game = GAMES.find((g) => g.code === draw.gameCode)!;
                return (
                  <UpcomingDrawCard key={draw.gameCode} draw={draw} game={game} />
                );
              })}
            </div>
          </section>

          <section className="hidden sm:block">
            <GrandmasNumbersPromotion variant="card" />
          </section>
        </aside>
      </div>
    </div>
  );
}
