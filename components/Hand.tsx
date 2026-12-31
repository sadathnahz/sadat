"use client";

import { useInView } from "motion/react";
import { useRef, useState } from "react";

/**
 * Handwritten text that traces its outline, then fills with ink.
 * PLACEHOLDER: uses a script font. Swap for Sadath's real signature SVG path when available.
 */
export function HandText({
  text,
  size = 30,
  width,
  delay = 200,
  duration = 1500,
  trigger = "load",
  className = "",
  label,
  replayOnHover = true,
}: {
  text: string;
  size?: number;
  width?: number;
  delay?: number;
  duration?: number;
  trigger?: "load" | "view";
  className?: string;
  label?: string;
  replayOnHover?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [run, setRun] = useState(0);
  const drawn = trigger === "load" || inView;
  const w = width ?? Math.round(text.length * size * 0.42 + size * 0.4);
  const h = Math.round(size * 1.35);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      // An empty label means the parent already names it (e.g. a link), so hide the drawing.
      role={label === "" ? undefined : "img"}
      aria-hidden={label === "" || undefined}
      aria-label={label === "" ? undefined : (label ?? text)}
      className={`overflow-visible ${className}`}
      onMouseEnter={replayOnHover ? () => setRun((r) => r + 1) : undefined}
    >
      <text
        key={run}
        x="2"
        y={size}
        fontSize={size}
        className={`draw ink-fill ${drawn ? "is-drawn" : ""}`}
        style={
          {
            fontFamily: "var(--font-hand)",
            fill: "currentColor",
            stroke: "currentColor",
            strokeWidth: 0.6,
            "--len": 420,
            "--dur": `${duration}ms`,
            "--delay": `${run ? 0 : delay}ms`,
          } as React.CSSProperties
        }
      >
        {text}
      </text>
    </svg>
  );
}
