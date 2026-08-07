import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryPaginationProps {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
}

export function HistoryPagination({ page, totalPages, buildHref }: HistoryPaginationProps) {
  if (totalPages <= 1) return null;

  const canGoPrevious = page > 1;
  const canGoNext = page < totalPages;

  return (
    <nav
      aria-label="History pagination"
      className="flex items-center justify-between gap-3 border-t pt-4"
    >
      <PageLink
        href={canGoPrevious ? buildHref(page - 1) : undefined}
        disabled={!canGoPrevious}
        label="Previous"
        icon={<ChevronLeft className="size-4" />}
        iconPosition="left"
      />
      <p className="text-sm font-medium text-muted-foreground">
        Page {page} of {totalPages}
      </p>
      <PageLink
        href={canGoNext ? buildHref(page + 1) : undefined}
        disabled={!canGoNext}
        label="Next"
        icon={<ChevronRight className="size-4" />}
        iconPosition="right"
      />
    </nav>
  );
}

function PageLink({
  href,
  disabled,
  label,
  icon,
  iconPosition,
}: {
  href?: string;
  disabled: boolean;
  label: string;
  icon: React.ReactNode;
  iconPosition: "left" | "right";
}) {
  const classes = cn(
    "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors",
    disabled
      ? "pointer-events-none opacity-40"
      : "hover:bg-accent hover:text-accent-foreground"
  );

  const content = (
    <>
      {iconPosition === "left" && icon}
      {label}
      {iconPosition === "right" && icon}
    </>
  );

  if (!href) {
    return (
      <span className={classes} aria-disabled="true">
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
