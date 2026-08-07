export interface ApiLotteryGame {
  code: string;
  name: string;
  description: string;
  country: string;
  countryCode: string;
  primaryColour: string;
  secondaryColour: string;
  mainNumberCount: number;
  mainNumberMin: number;
  mainNumberMax: number;
  bonusLabel: string | null;
  bonusNumberMin: number | null;
  bonusNumberMax: number | null;
  drawDays: string[];
  drawTime: string;
  currency: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ApiDrawNumber {
  number: number;
  position: number;
  numberType: string;
}

export interface ApiLotteryDraw {
  gameCode: string;
  gameName: string;
  drawNumber: number;
  drawDate: string;
  status: string;
  jackpotAmount: number | null;
  currency: string;
  rolloverAmount: number | null;
  numbers: ApiDrawNumber[];
  publishedAt: string | null;
  verifiedAt: string | null;
  verificationStatus: string;
  previousDrawDate: string | null;
  nextDrawDate: string | null;
}

export interface ApiUpcomingDraw {
  gameCode: string;
  gameName: string;
  drawNumber: number;
  drawDate: string;
  estimatedJackpot: number | null;
  currency: string;
}

export interface ApiNumberFrequency {
  gameCode: string;
  sampleSize: number;
  hot: number[];
  cold: number[];
}

export interface ApiPagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
