export type GameCode =
  | "uk-brunchtime"
  | "uk-lunchtime"
  | "uk-drivetime"
  | "uk-teatime"
  | "lotto"
  | "lotto-plus-1"
  | "lotto-plus-2"
  | "powerball"
  | "powerball-plus"
  | "daily-lotto";

export type NumberType = "Main" | "Bonus" | "PowerBall" | "Additional";

export type DrawStatus =
  | "scheduled"
  | "pending"
  | "live"
  | "published"
  | "corrected"
  | "unavailable";

export type VerificationStatus = "unverified" | "verified" | "corrected";

export interface LotteryGame {
  id: string;
  code: GameCode;
  name: string;
  shortName: string;
  description: string;
  country: string;
  countryCode: string;
  mainNumberCount: number;
  mainNumberRange: [number, number];
  bonusLabel: string | null;
  bonusNumberRange: [number, number] | null;
  drawDays: string[];
  drawTime: string;
  currency: string;
  sortOrder: number;
  isActive: boolean;
}

export interface DrawNumber {
  number: number;
  position: number;
  type: NumberType;
}

export interface LotteryDraw {
  id: string;
  gameCode: GameCode;
  drawNumber: number;
  drawDate: string; // ISO date
  status: DrawStatus;
  jackpotAmount: number | null;
  currency: string;
  rolloverAmount: number | null;
  numbers: DrawNumber[];
  publishedAt: string | null;
  verifiedAt: string | null;
  verificationStatus: VerificationStatus;
  previousDrawDate: string | null;
  nextDrawDate: string | null;
}

export interface UpcomingDraw {
  gameCode: GameCode;
  drawNumber: number;
  drawDate: string;
  estimatedJackpot: number | null;
  currency: string;
}

export interface NumberFrequency {
  gameCode: GameCode;
  sampleSize: number;
  hot: number[];
  cold: number[];
}
