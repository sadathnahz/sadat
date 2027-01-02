"use client";

import { setEffect, useEffectPref, usePrefersReducedMotion } from "./prefs";
import { sfx } from "./sound";
import { SnowIcon, SoundOffIcon, SoundOnIcon } from "./icons";

/**
 * Header switches beside the status pill:
 * - speaker: the UI hover/click/toggle sounds, on by default (speaker with waves = on,
 *   speaker with a cross = off).
 * - snowflake: the falling snow.
 */
export function EffectToggles({ className = "" }: { className?: string }) {
  const sounds = useEffectPref("sounds");
  const snow = useEffectPref("snow");
  const reduceMotion = usePrefersReducedMotion();

  const toggleSounds = () => {
    const on = !sounds;
    setEffect("sounds", on);
    // Confirm both ways: the "off" notes still play once, as the last sound.
    sfx.toggle(on, true);
  };
  const toggleSnow = () => {
    setEffect("snow", !snow);
    sfx.toggle(!snow);
  };

  const btn =
    "group relative flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-150 hover:border-wire-strong";
  return (
    <div className={`items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={toggleSounds}
        aria-label="Interface sounds"
        aria-pressed={sounds}
        title={sounds ? "Sounds on (click to mute)" : "Sounds off (click to turn on)"}
        data-sound="toggle"
        className={`${btn} ${sounds ? "text-ink" : "text-ink-3 hover:text-ink-2"}`}
      >
        {sounds ? <SoundOnIcon width={14} height={14} /> : <SoundOffIcon width={14} height={14} className="opacity-70" />}
      </button>
      {/* Snow never runs under reduced motion, so its switch is hidden there too. */}
      {!reduceMotion && (
        <button
          type="button"
          onClick={toggleSnow}
          aria-label={snow ? "Stop the snow" : "Let it snow"}
          aria-pressed={snow}
          title={snow ? "Stop the snow" : "Let it snow"}
          data-sound="toggle"
          className={btn}
        >
          <SnowIcon
            width={14}
            height={14}
            className={`text-sky-600 transition-opacity dark:text-sky-400 ${snow ? "" : "opacity-45 group-hover:opacity-75"}`}
          />
        </button>
      )}
    </div>
  );
}
