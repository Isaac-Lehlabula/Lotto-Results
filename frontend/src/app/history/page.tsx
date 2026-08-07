import type { Metadata } from "next";
import { fetchGames } from "@/lib/api/games";
import { fetchHistory } from "@/lib/api/results";
import { HistoryFilters } from "@/components/history/HistoryFilters";
import { HistoryResultList } from "@/components/history/HistoryResultList";
import { HistoryPagination } from "@/components/history/HistoryPagination";

export const metadata: Metadata = {
  title: "Draw History",
  description:
    "Search and browse historical Lotto, Lotto Plus, PowerBall, and Daily Lotto results by game, date, draw number, or winning number.",
};

interface HistorySearchParams {
  game?: string;
  dateFrom?: string;
  dateTo?: string;
  year?: string;
  month?: string;
  drawNumber?: string;
  winningNumber?: string;
  page?: string;
}

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<HistorySearchParams>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  const [games, history] = await Promise.all([
    fetchGames(),
    fetchHistory({
      gameCode: params.game,
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
      year: params.year ? Number(params.year) : undefined,
      month: params.month ? Number(params.month) : undefined,
      drawNumber: params.drawNumber ? Number(params.drawNumber) : undefined,
      winningNumber: params.winningNumber ? Number(params.winningNumber) : undefined,
      page,
      pageSize: 12,
    }),
  ]);

  const hasFilters = Object.entries(params).some(
    ([key, value]) => key !== "page" && Boolean(value)
  );

  function buildHref(targetPage: number) {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (key !== "page" && value) next.set(key, value);
    }
    if (targetPage > 1) next.set("page", String(targetPage));
    const query = next.toString();
    return query ? `/history?${query}` : "/history";
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Draw History</h1>
        <p className="text-sm text-muted-foreground">
          Browse verified results from every game, or narrow down by date, draw
          number, or a specific winning number.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <HistoryFilters games={games} />

        <div className="flex-1 flex flex-col gap-6">
          <HistoryResultList
            draws={history.items}
            games={games}
            total={history.total}
            hasFilters={hasFilters}
          />
          <HistoryPagination
            page={history.page}
            totalPages={history.totalPages}
            buildHref={buildHref}
          />
        </div>
      </div>
    </div>
  );
}
