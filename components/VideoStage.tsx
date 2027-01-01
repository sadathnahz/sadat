"use client";

import { useState } from "react";
import type { Media } from "@/content/site";
import { MediaStage } from "./Placeholder";

/**
 * A YouTube video as a viewer slide, loaded only on demand: until someone presses play it's the
 * self-hosted poster (`media.image`) with a play button, so no YouTube request is made. Playing swaps
 * in a youtube-nocookie.com iframe. When `active` turns false (the slide or the viewer is leaving)
 * the iframe unmounts, which stops playback immediately.
 */
export function VideoStage({ media, active, className = "" }: { media: Media; active: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const video = media.video;
  if (!video) return null;
  const src = `https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&playsinline=1`;

  return (
    <div
      className={`relative mx-auto w-[min(100%,calc(62vh*16/9))] overflow-hidden rounded-[var(--radius)] bg-surface ${className}`}
      style={{ aspectRatio: "16 / 9" }}
    >
      {playing && active ? (
        <iframe
          src={src}
          title={video.title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          <MediaStage media={media} ratio="16 / 9" fit="cover" priority sizes="(min-width: 960px) 880px, 92vw" className="absolute inset-0 h-full w-full" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="group absolute inset-0 grid place-items-center"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-black/70 text-white shadow-[0_10px_30px_rgb(0_0_0/0.35)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-focus-visible:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-1">
                <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
