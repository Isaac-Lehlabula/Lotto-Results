"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RefreshButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-9"
      disabled={isPending}
      onClick={() => startTransition(() => router.refresh())}
      aria-label="Refresh results"
      title="Refresh results"
    >
      <RotateCw
        className={cn("size-4", isPending && "animate-spin")}
        aria-hidden="true"
      />
    </Button>
  );
}
