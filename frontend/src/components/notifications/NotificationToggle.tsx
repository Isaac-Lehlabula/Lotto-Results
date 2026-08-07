"use client";

import { Bell, BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNotificationPreferences } from "@/hooks/useNotificationPreferences";

interface NotificationToggleProps {
  gameCode: string;
  gameName: string;
  variant?: "icon" | "full";
  className?: string;
}

export function NotificationToggle({
  gameCode,
  gameName,
  variant = "icon",
  className,
}: NotificationToggleProps) {
  const { isSubscribed, toggle } = useNotificationPreferences();
  const active = isSubscribed(gameCode);

  const label = active
    ? `Turn off notifications for ${gameName}`
    : `Notify me about ${gameName} results`;

  if (variant === "full") {
    return (
      <Button
        type="button"
        variant={active ? "default" : "outline"}
        size="sm"
        onClick={() => toggle(gameCode)}
        aria-pressed={active}
        aria-label={label}
        className={cn("gap-1.5", className)}
      >
        {active ? (
          <BellRing className="size-4" aria-hidden="true" />
        ) : (
          <Bell className="size-4" aria-hidden="true" />
        )}
        {active ? "Notifying" : "Notify me"}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={() => toggle(gameCode)}
      aria-pressed={active}
      aria-label={label}
      className={cn(
        "size-9",
        active && "border-primary text-primary",
        className
      )}
    >
      {active ? (
        <BellRing className="size-4" aria-hidden="true" />
      ) : (
        <Bell className="size-4" aria-hidden="true" />
      )}
    </Button>
  );
}
