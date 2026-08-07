"use client";

import { useSyncExternalStore } from "react";

export function useLiveText(compute: () => string, intervalMs: number): string {
  return useSyncExternalStore(
    (callback) => {
      const id = setInterval(callback, intervalMs);
      return () => clearInterval(id);
    },
    compute,
    compute
  );
}
