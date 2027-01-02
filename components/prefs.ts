"use client";

import { useSyncExternalStore } from "react";
import { effects } from "@/content/site";

/**
 * Visitor preferences for effects, persisted in localStorage (`fx-<key>`, "on" | "off").
 * - sounds: the UI hover/click/toggle sounds (the header speaker icon). On by default.
 * - snow: the falling snow canvas.
 * Defaults come from `effects` in content/site.ts.
 */
type Key = "sounds" | "snow";
const defaults: Record<Key, boolean> = { sounds: effects.soundsDefault, snow: effects.snowDefault };

/**
 * One-time migration of older keys:
 * - `fx-ambience` (the removed snowfall sound) is deleted; it said nothing about UI sounds.
 * - `fx-sound` (the original single switch that muted everything) becomes `fx-sounds`, so a
 *   visitor who had chosen silence stays silent.
 */
function migrate() {
  try {
    localStorage.removeItem("fx-ambience");
    const old = localStorage.getItem("fx-sound");
    if (old === null) return;
    if (localStorage.getItem("fx-sounds") === null && (old === "on" || old === "off")) localStorage.setItem("fx-sounds", old);
    localStorage.removeItem("fx-sound");
  } catch {}
}
let migrated = false;
const state: Partial<Record<Key, boolean>> = {};
const listeners = new Set<() => void>();

/** Current value, for non-React code (e.g. the sound engine). */
export function readEffect(key: Key): boolean {
  return read(key);
}

function read(key: Key): boolean {
  if (!migrated) {
    migrated = true;
    migrate();
  }
  if (state[key] === undefined) {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(`fx-${key}`);
    } catch {}
    state[key] = stored === "on" ? true : stored === "off" ? false : defaults[key];
  }
  return state[key]!;
}

export function setEffect(key: Key, on: boolean) {
  state[key] = on;
  try {
    localStorage.setItem(`fx-${key}`, on ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useEffectPref(key: Key) {
  return useSyncExternalStore(
    subscribe,
    () => read(key),
    () => defaults[key],
  );
}


const RM = "(prefers-reduced-motion: reduce)";
/** Hydration-safe reduced-motion flag (false on the server and during hydration). */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(RM);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM).matches,
    () => false,
  );
}
