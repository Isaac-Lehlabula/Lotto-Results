import type {
  DrawStatus,
  GameCode,
  LotteryDraw,
  NumberFrequency,
  NumberType,
  UpcomingDraw,
  VerificationStatus,
} from "@/types/lottery";
import { apiFetch } from "./client";
import type {
  ApiLotteryDraw,
  ApiNumberFrequency,
  ApiPagedResult,
  ApiUpcomingDraw,
} from "./types";

function mapDraw(dto: ApiLotteryDraw): LotteryDraw {
  return {
    id: `${dto.gameCode}-${dto.drawNumber}`,
    gameCode: dto.gameCode as GameCode,
    drawNumber: dto.drawNumber,
    drawDate: dto.drawDate,
    status: dto.status.toLowerCase() as DrawStatus,
    jackpotAmount: dto.jackpotAmount,
    currency: dto.currency,
    rolloverAmount: dto.rolloverAmount,
    numbers: dto.numbers.map((n) => ({
      number: n.number,
      position: n.position,
      type: n.numberType as NumberType,
    })),
    publishedAt: dto.publishedAt,
    verifiedAt: dto.verifiedAt,
    verificationStatus: dto.verificationStatus.toLowerCase() as VerificationStatus,
    previousDrawDate: dto.previousDrawDate,
    nextDrawDate: dto.nextDrawDate,
  };
}

function mapUpcoming(dto: ApiUpcomingDraw): UpcomingDraw {
  return {
    gameCode: dto.gameCode as GameCode,
    drawNumber: dto.drawNumber,
    drawDate: dto.drawDate,
    estimatedJackpot: dto.estimatedJackpot,
    currency: dto.currency,
  };
}

export async function fetchLatestDraws(): Promise<LotteryDraw[]> {
  const draws = await apiFetch<ApiLotteryDraw[]>("/api/results/latest");
  return draws.map(mapDraw);
}

export async function fetchLatestDrawForGame(gameCode: string): Promise<LotteryDraw | null> {
  try {
    const draw = await apiFetch<ApiLotteryDraw>(`/api/results/latest/${gameCode}`);
    return mapDraw(draw);
  } catch {
    return null;
  }
}

export async function fetchDrawByDate(
  gameCode: string,
  drawDate: string
): Promise<LotteryDraw | null> {
  try {
    const draw = await apiFetch<ApiLotteryDraw>(`/api/results/${gameCode}/${drawDate}`);
    return mapDraw(draw);
  } catch {
    return null;
  }
}

export interface HistoryFilters {
  gameCode?: string;
  dateFrom?: string;
  dateTo?: string;
  year?: number;
  month?: number;
  drawNumber?: number;
  winningNumber?: number;
  page?: number;
  pageSize?: number;
}

export interface HistoryResult {
  items: LotteryDraw[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export async function fetchHistory(filters: HistoryFilters): Promise<HistoryResult> {
  const params = new URLSearchParams();
  if (filters.gameCode) params.set("gameCode", filters.gameCode);
  if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
  if (filters.dateTo) params.set("dateTo", filters.dateTo);
  if (filters.year) params.set("year", String(filters.year));
  if (filters.month) params.set("month", String(filters.month));
  if (filters.drawNumber) params.set("drawNumber", String(filters.drawNumber));
  if (filters.winningNumber) params.set("winningNumber", String(filters.winningNumber));
  params.set("page", String(filters.page ?? 1));
  params.set("pageSize", String(filters.pageSize ?? 12));

  const result = await apiFetch<ApiPagedResult<ApiLotteryDraw>>(
    `/api/results/history?${params.toString()}`
  );

  return {
    items: result.items.map(mapDraw),
    total: result.total,
    page: result.page,
    pageSize: result.pageSize,
    totalPages: result.totalPages,
  };
}

export async function fetchUpcomingDraws(): Promise<UpcomingDraw[]> {
  const draws = await apiFetch<ApiUpcomingDraw[]>("/api/upcoming-draws");
  return draws.map(mapUpcoming);
}

export async function fetchNumberFrequency(
  gameCode: string
): Promise<NumberFrequency | null> {
  try {
    const dto = await apiFetch<ApiNumberFrequency>(
      `/api/results/${gameCode}/number-frequency`,
      { revalidate: 300 }
    );
    return {
      gameCode: dto.gameCode as GameCode,
      sampleSize: dto.sampleSize,
      hot: dto.hot,
      cold: dto.cold,
    };
  } catch {
    return null;
  }
}
