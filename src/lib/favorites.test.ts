import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getFavoriteIds, reloadFavorites, toggleFavorite } from "./favorites";

const memory = new Map<string, string>();

const storage = {
  getItem(key: string) {
    return memory.has(key) ? memory.get(key)! : null;
  },
  setItem(key: string, value: string) {
    memory.set(key, value);
  },
  removeItem(key: string) {
    memory.delete(key);
  },
  clear() {
    memory.clear();
  },
};

beforeEach(() => {
  memory.clear();
  vi.stubGlobal("localStorage", storage);
  reloadFavorites();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("favorites", () => {
  it("persists a kept couplet across a reload", () => {
    toggleFavorite("m1-01");
    expect(getFavoriteIds()).toEqual(["m1-01"]);

    reloadFavorites();
    expect(getFavoriteIds()).toEqual(["m1-01"]);
  });

  it("keeps the newest id first and drops an id when it is toggled off", () => {
    toggleFavorite("m1-01");
    toggleFavorite("sh13");
    reloadFavorites();
    expect(getFavoriteIds()).toEqual(["sh13", "m1-01"]);

    toggleFavorite("m1-01");
    reloadFavorites();
    expect(getFavoriteIds()).toEqual(["sh13"]);
  });

  it("ignores stored values that are not a list of ids", () => {
    storage.setItem("rumi-daily.favorites.v1", "{");
    reloadFavorites();
    expect(getFavoriteIds()).toEqual([]);

    storage.setItem("rumi-daily.favorites.v1", JSON.stringify(["sh441", 12, null]));
    reloadFavorites();
    expect(getFavoriteIds()).toEqual(["sh441"]);
  });
});
