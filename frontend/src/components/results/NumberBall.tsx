import { cn } from "@/lib/utils";
import { getGameTheme } from "@/lib/design/game-theme";
import type { GameCode, NumberType } from "@/types/lottery";

export type NumberBallSize = "compact" | "default" | "featured";

interface NumberBallProps {
  value: number;
  type: NumberType;
  game: GameCode;
  size?: NumberBallSize;
  className?: string;
}

const sizeClasses: Record<NumberBallSize, string> = {
  compact: "size-8 text-xs sm:size-9 sm:text-sm",
  default: "size-10 text-sm sm:size-12 sm:text-base",
  featured: "size-12 text-lg sm:size-14 sm:text-xl md:size-16 md:text-2xl",
};

export function NumberBall({
  value,
  type,
  game,
  size = "default",
  className,
}: NumberBallProps) {
  const theme = getGameTheme(game);
  const isBonus = type !== "Main";
  const label =
    type === "PowerBall"
      ? `PowerBall ${value}`
      : type === "Bonus"
      ? `Bonus ball ${value}`
      : type === "Additional"
      ? `Additional number ${value}`
      : `Number ${value}`;

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full font-bold tabular-nums leading-none select-none shadow-ball",
        sizeClasses[size],
        isBonus
          ? cn("bg-surface border-2", theme.border, theme.text)
          : cn(theme.accent, theme.onAccent),
        className
      )}
    >
      {value}
    </span>
  );
}
