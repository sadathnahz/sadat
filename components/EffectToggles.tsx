"use client";

import { setEffect, useEffectPref, usePrefersReducedMotion } from "./prefs";
import { sfx } from "./sound";
import { SnowIcon, SoundOffIcon, SoundOnIcon } from "./icons";

/** Sound and snow switches, as small icon buttons beside the status pill in the header. */
export function EffectToggles({ className = "" }: { className?: string }) {
  const sound = useEffectPref("sound");
  const snow = useEffectPref("snow");
  const reduceMotion = usePrefersReducedMotion();

  const toggleSound = () => {
    setEffect("sound", !sound);
    if (!sound) sfx.toggle(true); // confirm it's on; turning off stays silent
  };
  const toggleSnow = () => {
    setEffect("snow", !snow);
    if (sound) sfx.toggle(!snow);
  };

  const btn =
    "group relative flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface transition-colors duration-150 hover:border-wire-strong";
  return (
    <div className={`items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={toggleSound}
        aria-label={sound ? "Mute sounds" : "Turn on sounds"}
        aria-pressed={sound}
        title={sound ? "Mute sounds" : "Turn on sounds"}
        data-sound="toggle"
        className={`${btn} ${sound ? "text-ink" : "text-ink-3 hover:text-ink-2"}`}
      >
        {sound ? <SoundOnIcon width={14} height={14} /> : <SoundOffIcon width={14} height={14} />}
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
