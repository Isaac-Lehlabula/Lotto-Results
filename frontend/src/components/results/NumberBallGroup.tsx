import { cn } from "@/lib/utils";
import type { DrawNumber, GameCode } from "@/types/lottery";
import type { HTMLAttributes } from "react";
import { NumberBall, type NumberBallSize } from "./NumberBall";

interface NumberBallGroupProps extends HTMLAttributes<HTMLDivElement> {
  numbers: DrawNumber[];
  game: GameCode;
  size?: NumberBallSize;
}

const gapClasses: Record<NumberBallSize, string> = {
  compact: "gap-1.5",
  default: "gap-2 sm:gap-2.5",
  featured: "gap-2.5 sm:gap-3",
};

export function NumberBallGroup({
  numbers,
  game,
  size = "default",
  className,
  ...rest
}: NumberBallGroupProps) {
  const main = numbers
    .filter((n) => n.type === "Main")
    .sort((a, b) => a.position - b.position);
  const bonus = numbers
    .filter((n) => n.type !== "Main")
    .sort((a, b) => a.position - b.position);

  return (
    <div
      className={cn(
        "flex min-w-0 flex-wrap items-center",
        gapClasses[size],
        className
      )}
      {...rest}
    >
      {main.map((n) => (
        <NumberBall
          key={`main-${n.position}`}
          value={n.number}
          type={n.type}
          game={game}
          size={size}
        />
      ))}
      {bonus.length > 0 && (
        <>
          <span
            aria-hidden="true"
            className="mx-0.5 text-muted-foreground font-semibold text-sm sm:text-base"
          >
            +
          </span>
          {bonus.map((n) => (
            <NumberBall
              key={`bonus-${n.position}`}
              value={n.number}
              type={n.type}
              game={game}
              size={size}
            />
          ))}
        </>
      )}
    </div>
  );
}
