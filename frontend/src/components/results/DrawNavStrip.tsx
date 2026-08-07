import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDrawDateShort } from "@/lib/format";

interface DrawNavStripProps {
  gameCode: string;
  previousDrawDate: string | null;
  nextDrawDate: string | null;
}

export function DrawNavStrip({ gameCode, previousDrawDate, nextDrawDate }: DrawNavStripProps) {
  return (
    <nav aria-label="Adjacent draws" className="flex items-center justify-between gap-3">
      <NavLink
        href={previousDrawDate ? `/results/${gameCode}/${previousDrawDate}` : undefined}
        label={previousDrawDate ? formatDrawDateShort(previousDrawDate) : undefined}
        direction="previous"
      />
      <NavLink
        href={nextDrawDate ? `/results/${gameCode}/${nextDrawDate}` : undefined}
        label={nextDrawDate ? formatDrawDateShort(nextDrawDate) : undefined}
        direction="next"
      />
    </nav>
  );
}

function NavLink({
  href,
  label,
  direction,
}: {
  href?: string;
  label?: string;
  direction: "previous" | "next";
}) {
  const classes = cn(
    "flex min-h-11 flex-1 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors",
    href ? "hover:bg-accent hover:text-accent-foreground" : "pointer-events-none opacity-30",
    direction === "next" && "justify-end text-right"
  );

  const content = (
    <>
      {direction === "previous" && <ChevronLeft className="size-4 shrink-0" />}
      <span className="flex flex-col leading-tight">
        <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {direction === "previous" ? "Previous draw" : "Next draw"}
        </span>
        <span>{label ?? "—"}</span>
      </span>
      {direction === "next" && <ChevronRight className="size-4 shrink-0" />}
    </>
  );

  if (!href) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
