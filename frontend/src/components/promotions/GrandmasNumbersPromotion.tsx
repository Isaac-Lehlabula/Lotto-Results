import { Sparkles, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { GRANDMAS_NUMBERS_URL } from "@/lib/promotions";

interface GrandmasNumbersPromotionProps {
  variant?: "card" | "banner";
  className?: string;
}

export function GrandmasNumbersPromotion({
  variant = "card",
  className,
}: GrandmasNumbersPromotionProps) {
  if (variant === "banner") {
    return (
      <a
        href={GRANDMAS_NUMBERS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex items-center justify-between gap-3 rounded-2xl border bg-surface-sunken px-4 py-3.5 transition-colors hover:bg-accent",
          className
        )}
      >
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-game-lotto-plus-2-soft text-game-lotto-plus-2">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <p className="text-sm">
            <span className="font-semibold">Grandma always had a number for everything.</span>{" "}
            <span className="text-muted-foreground">
              Discover her lucky numbers on Grandmas Numbers.
            </span>
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-muted-foreground">
          Grandmas Numbers
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </a>
    );
  }

  return (
    <a
      href={GRANDMAS_NUMBERS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group block rounded-3xl border bg-gradient-to-br from-game-lotto-plus-2-soft to-surface p-5 shadow-card transition-shadow hover:shadow-card-lg sm:p-6",
        className
      )}
    >
      <span className="inline-flex size-10 items-center justify-center rounded-full bg-game-lotto-plus-2 text-white">
        <Sparkles className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-lg font-bold">
        Grandma always had a number for everything.
      </h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Discover her lucky numbers on Grandmas Numbers, our companion app.
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-game-lotto-plus-2">
        Open Grandmas Numbers
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
      <span className="mt-3 block text-xs text-muted-foreground">
        Opens Grandmas Numbers as a separate website
      </span>
    </a>
  );
}
