"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "lotto:notification-subscriptions";
const CHANGE_EVENT = "lotto:notifications-changed";

function readRaw(): string {
  if (typeof window === "undefined") return "[]";
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function parseRaw(raw: string): string[] {
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useNotificationPreferences() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  const subscribed = useMemo(() => parseRaw(raw), [raw]);

  const isSubscribed = useCallback(
    (gameCode: string) => subscribed.includes(gameCode),
    [subscribed]
  );

  const toggle = useCallback((gameCode: string) => {
    const current = parseRaw(readRaw());
    const next = current.includes(gameCode)
      ? current.filter((c) => c !== gameCode)
      : [...current, gameCode];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { subscribed, isSubscribed, toggle };
}
