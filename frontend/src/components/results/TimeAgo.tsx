"use client";

import { useLiveText } from "@/hooks/useLiveText";
import { formatTimeSince } from "@/lib/format";

export function TimeAgo({ iso, className }: { iso: string; className?: string }) {
  const label = useLiveText(() => formatTimeSince(iso), 30_000);

  return (
    <time dateTime={iso} className={className} suppressHydrationWarning>
      {label}
    </time>
  );
}
