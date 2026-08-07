import { notFound, redirect } from "next/navigation";
import { fetchLatestDrawForGame } from "@/lib/api/results";

export default async function LatestResultForGamePage({
  params,
}: {
  params: Promise<{ gameCode: string }>;
}) {
  const { gameCode } = await params;
  const draw = await fetchLatestDrawForGame(gameCode);

  if (!draw) {
    notFound();
  }

  redirect(`/results/${gameCode}/${draw.drawDate}`);
}
