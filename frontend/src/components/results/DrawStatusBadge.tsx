import { CheckCircle2, Clock, AlertTriangle, XCircle, CalendarClock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DrawStatus } from "@/types/lottery";
import { LiveBadge } from "./LiveBadge";

interface DrawStatusBadgeProps {
  status: DrawStatus;
  className?: string;
}

export function DrawStatusBadge({ status, className }: DrawStatusBadgeProps) {
  if (status === "live") return <LiveBadge className={className} />;

  const config = {
    scheduled: {
      icon: CalendarClock,
      label: "Upcoming",
      classes: "bg-muted text-muted-foreground",
    },
    pending: {
      icon: Clock,
      label: "Draw pending",
      classes: "bg-warning/15 text-warning-foreground dark:text-warning",
    },
    published: {
      icon: CheckCircle2,
      label: "Verified result",
      classes: "bg-success/15 text-success dark:text-success",
    },
    corrected: {
      icon: AlertTriangle,
      label: "Corrected",
      classes: "bg-warning/15 text-warning-foreground dark:text-warning",
    },
    unavailable: {
      icon: XCircle,
      label: "Unavailable",
      classes: "bg-destructive/10 text-destructive",
    },
  }[status];

  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        config.classes,
        className
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {config.label}
    </span>
  );
}
