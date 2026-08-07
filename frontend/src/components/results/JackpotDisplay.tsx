import { cn } from "@/lib/utils";
import { formatJackpot } from "@/lib/format";

interface JackpotDisplayProps {
  amount: number | null;
  currency: string;
  label?: string;
  size?: "sm" | "lg";
  className?: string;
}

export function JackpotDisplay({
  amount,
  currency,
  label = "Estimated Jackpot",
  size = "sm",
  className,
}: JackpotDisplayProps) {
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <span
        className={cn(
          "font-extrabold tabular-nums leading-tight",
          size === "lg" ? "text-3xl sm:text-4xl" : "text-lg sm:text-xl"
        )}
      >
        {formatJackpot(amount, currency)}
      </span>
    </div>
  );
}
