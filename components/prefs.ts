"use client";

import { useSyncExternalStore } from "react";
import { effects } from "@/content/site";

/**
 * Visitor preferences for ambient effects, persisted in localStorage (`fx-<key>`).
 * - ambience: the snowfall/wind sound bed (the header speaker icon). UI hover/click sounds are
 *   always on and have no setting.
 * - snow: the falling snow canvas.
 * Defaults come from `effects` in content/site.ts.
 */
type Key = "ambience" | "snow";
const defaults: Record<Key, boolean> = { ambience: effects.ambienceDefault, snow: effects.snowDefault };

/**
 * One-time migration from the old model, where a single `fx-sound` switch muted everything
 * (and played the ambience with snow). Nobody stays muted now, since UI sounds are always on;
 * visitors who had sound on keep hearing the ambience, everyone else starts with it off.
 */
function migrate() {
  try {
    const old = localStorage.getItem("fx-sound");
    if (old === null) return;
    if (localStorage.getItem("fx-ambience") === null && old === "on") localStorage.setItem("fx-ambience", "on");
    localStorage.removeItem("fx-sound");
  } catch {}
}
let migrated = false;
const state: Partial<Record<Key, boolean>> = {};
const listeners = new Set<() => void>();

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
