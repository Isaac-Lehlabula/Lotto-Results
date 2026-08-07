import type { MetadataRoute } from "next";
import { fetchGames } from "@/lib/api/games";
import { fetchHistory } from "@/lib/api/results";

const BASE_URL = "https://luckynumbersresults.example.com";

async function fetchAllDraws() {
  const pageSize = 100;
  const first = await fetchHistory({ page: 1, pageSize });
  const rest = await Promise.all(
    Array.from({ length: first.totalPages - 1 }, (_, i) =>
      fetchHistory({ page: i + 2, pageSize })
    )
  );
  return [first, ...rest].flatMap((page) => page.items);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [games, draws] = await Promise.all([fetchGames(), fetchAllDraws()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: "always", priority: 1 },
    { url: `${BASE_URL}/history`, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/games`, changeFrequency: "weekly", priority: 0.7 },
  ];

  const gameRoutes: MetadataRoute.Sitemap = games.flatMap((game) => [
    { url: `${BASE_URL}/games/${game.code}`, changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${BASE_URL}/results/${game.code}`, changeFrequency: "daily" as const, priority: 0.8 },
  ]);

  const drawRoutes: MetadataRoute.Sitemap = draws.map((draw) => ({
    url: `${BASE_URL}/results/${draw.gameCode}/${draw.drawDate}`,
    lastModified: draw.publishedAt ?? undefined,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...gameRoutes, ...drawRoutes];
}
