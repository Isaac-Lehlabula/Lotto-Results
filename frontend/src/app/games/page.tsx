import type { Metadata } from "next";
import { fetchGames } from "@/lib/api/games";
import { GamesGrid } from "@/components/games/GamesGrid";

export const metadata: Metadata = {
  title: "Games",
  description:
    "Explore every game on LuckyNumbersResults: UK49s, Lotto, Lotto Plus 1, Lotto Plus 2, PowerBall, PowerBall Plus, and Daily Lotto.",
};

export default async function GamesPage() {
  const games = await fetchGames();

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Games</h1>
        <p className="text-sm text-muted-foreground">
          Every game LuckyNumbersResults tracks, with its draw schedule and format.
        </p>
      </div>

      <div className="mt-6">
        <GamesGrid games={games} />
      </div>
    </div>
  );
}
