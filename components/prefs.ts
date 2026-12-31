"use client";

import { useSyncExternalStore } from "react";
import { effects } from "@/content/site";

/**
 * Visitor preferences for ambient effects (sound, snow), persisted in localStorage.
 * Defaults come from `effects` in content/site.ts.
 */
type Key = "sound" | "snow";
const defaults: Record<Key, boolean> = { sound: effects.soundDefault, snow: effects.snowDefault };
const state: Partial<Record<Key, boolean>> = {};
const listeners = new Set<() => void>();

function read(key: Key): boolean {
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

export const isSoundOn = () => read("sound");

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
