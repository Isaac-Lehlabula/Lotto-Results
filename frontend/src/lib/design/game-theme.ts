import type { GameCode } from "@/types/lottery";

export interface GameTheme {
  accent: string;
  accentSoft: string;
  onAccent: string;
  ring: string;
  border: string;
  bg: string;
  text: string;
  softBg: string;
}

// Tailwind's scanner needs literal class names, so each theme is spelled out
// in full rather than built from a template string.
const themes: Record<GameCode, GameTheme> = {
  "uk-brunchtime": {
    accent: "bg-game-uk-brunchtime",
    accentSoft: "bg-game-uk-brunchtime-soft",
    onAccent: "text-white",
    ring: "ring-game-uk-brunchtime",
    border: "border-game-uk-brunchtime",
    bg: "bg-game-uk-brunchtime",
    text: "text-game-uk-brunchtime",
    softBg: "bg-game-uk-brunchtime-soft",
  },
  "uk-lunchtime": {
    accent: "bg-game-uk-lunchtime",
    accentSoft: "bg-game-uk-lunchtime-soft",
    onAccent: "text-white",
    ring: "ring-game-uk-lunchtime",
    border: "border-game-uk-lunchtime",
    bg: "bg-game-uk-lunchtime",
    text: "text-game-uk-lunchtime",
    softBg: "bg-game-uk-lunchtime-soft",
  },
  "uk-drivetime": {
    accent: "bg-game-uk-drivetime",
    accentSoft: "bg-game-uk-drivetime-soft",
    onAccent: "text-white",
    ring: "ring-game-uk-drivetime",
    border: "border-game-uk-drivetime",
    bg: "bg-game-uk-drivetime",
    text: "text-game-uk-drivetime",
    softBg: "bg-game-uk-drivetime-soft",
  },
  "uk-teatime": {
    accent: "bg-game-uk-teatime",
    accentSoft: "bg-game-uk-teatime-soft",
    onAccent: "text-white",
    ring: "ring-game-uk-teatime",
    border: "border-game-uk-teatime",
    bg: "bg-game-uk-teatime",
    text: "text-game-uk-teatime",
    softBg: "bg-game-uk-teatime-soft",
  },
  lotto: {
    accent: "bg-game-lotto",
    accentSoft: "bg-game-lotto-soft",
    onAccent: "text-white",
    ring: "ring-game-lotto",
    border: "border-game-lotto",
    bg: "bg-game-lotto",
    text: "text-game-lotto",
    softBg: "bg-game-lotto-soft",
  },
  "lotto-plus-1": {
    accent: "bg-game-lotto-plus-1",
    accentSoft: "bg-game-lotto-plus-1-soft",
    onAccent: "text-white",
    ring: "ring-game-lotto-plus-1",
    border: "border-game-lotto-plus-1",
    bg: "bg-game-lotto-plus-1",
    text: "text-game-lotto-plus-1",
    softBg: "bg-game-lotto-plus-1-soft",
  },
  "lotto-plus-2": {
    accent: "bg-game-lotto-plus-2",
    accentSoft: "bg-game-lotto-plus-2-soft",
    onAccent: "text-white",
    ring: "ring-game-lotto-plus-2",
    border: "border-game-lotto-plus-2",
    bg: "bg-game-lotto-plus-2",
    text: "text-game-lotto-plus-2",
    softBg: "bg-game-lotto-plus-2-soft",
  },
  powerball: {
    accent: "bg-game-powerball",
    accentSoft: "bg-game-powerball-soft",
    onAccent: "text-white",
    ring: "ring-game-powerball",
    border: "border-game-powerball",
    bg: "bg-game-powerball",
    text: "text-game-powerball",
    softBg: "bg-game-powerball-soft",
  },
  "powerball-plus": {
    accent: "bg-game-powerball-plus",
    accentSoft: "bg-game-powerball-plus-soft",
    onAccent: "text-white",
    ring: "ring-game-powerball-plus",
    border: "border-game-powerball-plus",
    bg: "bg-game-powerball-plus",
    text: "text-game-powerball-plus",
    softBg: "bg-game-powerball-plus-soft",
  },
  "daily-lotto": {
    accent: "bg-game-daily-lotto",
    accentSoft: "bg-game-daily-lotto-soft",
    onAccent: "text-white",
    ring: "ring-game-daily-lotto",
    border: "border-game-daily-lotto",
    bg: "bg-game-daily-lotto",
    text: "text-game-daily-lotto",
    softBg: "bg-game-daily-lotto-soft",
  },
};

export function getGameTheme(code: GameCode): GameTheme {
  return themes[code];
}
