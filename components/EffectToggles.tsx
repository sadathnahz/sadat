"use client";

import { setEffect, useEffectPref, usePrefersReducedMotion } from "./prefs";
import { ambience as playAmbience, sfx } from "./sound";
import { SnowIcon, SoundOffIcon, SoundOnIcon } from "./icons";

/**
 * Header switches beside the status pill:
 * - speaker: the snowfall ambience only (UI sounds are always on). It works on its own,
 *   with or without the visual snow, so turning it on is always audible.
 * - snowflake: the falling snow.
 */
export function EffectToggles({ className = "" }: { className?: string }) {
  const amb = useEffectPref("ambience");
  const snow = useEffectPref("snow");
  const reduceMotion = usePrefersReducedMotion();

  const toggleAmbience = () => {
    const on = !amb;
    sfx.toggle(on);
    // Start (or stop) right here, inside the click, so the browser allows audio immediately.
    playAmbience(on);
    setEffect("ambience", on);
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
        onClick={toggleAmbience}
        aria-label={amb ? "Turn off the snowfall sound" : "Play the snowfall sound"}
        aria-pressed={amb}
        title={amb ? "Snowfall sound: on" : "Snowfall sound: off"}
        data-sound="toggle"
        className={`${btn} ${amb ? "border-wire-strong text-ink" : "text-ink-3 hover:text-ink-2"}`}
      >
        {amb ? <SoundOnIcon width={14} height={14} /> : <SoundOffIcon width={14} height={14} />}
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
