import type { GameCode, LotteryGame } from "@/types/lottery";
import { apiFetch } from "./client";
import type { ApiLotteryGame } from "./types";

function mapGame(dto: ApiLotteryGame): LotteryGame {
  return {
    id: dto.code,
    code: dto.code as GameCode,
    name: dto.name,
    shortName: dto.name,
    description: dto.description,
    country: dto.country,
    countryCode: dto.countryCode,
    mainNumberCount: dto.mainNumberCount,
    mainNumberRange: [dto.mainNumberMin, dto.mainNumberMax],
    bonusLabel: dto.bonusLabel,
    bonusNumberRange:
      dto.bonusNumberMin != null && dto.bonusNumberMax != null
        ? [dto.bonusNumberMin, dto.bonusNumberMax]
        : null,
    drawDays: dto.drawDays,
    drawTime: dto.drawTime,
    currency: dto.currency,
    sortOrder: dto.sortOrder,
    isActive: dto.isActive,
  };
}

export async function fetchGames(): Promise<LotteryGame[]> {
  const games = await apiFetch<ApiLotteryGame[]>("/api/games");
  return games.map(mapGame);
}
