"use client";

import { useLiveText } from "@/hooks/useLiveText";
import { formatCountdown } from "@/lib/format";

export function Countdown({
  target,
  className,
}: {
  target: string;
  className?: string;
}) {
  const label = useLiveText(() => formatCountdown(target), 60_000);

  return (
    <span className={className} suppressHydrationWarning>
      {label}
    </span>
  );
}
