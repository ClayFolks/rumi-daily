import { useSyncExternalStore } from "react";

const KEY = "rumi-daily.favorites.v1";

function readIds(): string[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

let snapshot: readonly string[] = readIds();
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleFavorite(id: string) {
  snapshot = snapshot.includes(id)
    ? snapshot.filter((item) => item !== id)
    : [id, ...snapshot];
  try {
    localStorage.setItem(KEY, JSON.stringify(snapshot));
  } catch {
    // Private mode can refuse storage. The heart still toggles for this visit.
  }
  emit();
}

export function getFavoriteIds(): readonly string[] {
  return snapshot;
}

/** Read storage again, as a new page load would. */
export function reloadFavorites() {
  snapshot = readIds();
  emit();
}

export function useFavorites(): readonly string[] {
  return useSyncExternalStore(subscribe, () => snapshot, () => []);
}
