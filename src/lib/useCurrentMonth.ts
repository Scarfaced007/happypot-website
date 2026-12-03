"use client";

import { useSyncExternalStore } from "react";

/**
 * Current month (1-12) without reading the clock during static prerendering.
 * `useSyncExternalStore` uses getServerSnapshot on the server, so the build
 * stays deterministic; on the client it reads the real month once hydrated.
 */
const subscribe = () => () => {};
const getSnapshot = () => new Date().getMonth() + 1;
const getServerSnapshot = () => 5; // May — a safe, static prerender fallback

export function useCurrentMonth(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
