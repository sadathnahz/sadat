"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Quote } from "@/content/site";
import { QuoteCard } from "./Quote";

/** One testimonial at a time, with a small pager. No autoplay (less motion, easier to read). */
export function QuoteRotator({ quotes: all }: { quotes: Quote[] }) {
  const [i, setI] = useState(0);
  // Only real quotes: placeholders never show in the carousel.
  const quotes = all.filter((q) => q.text);
  if (!quotes.length) return null;
  return (
    <div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={i}
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.25 }}
        >
          <QuoteCard quote={quotes[i]} />
        </motion.div>
      </AnimatePresence>
      {quotes.length > 1 && (
        <div className="mt-2 flex" role="group" aria-label="Choose testimonial">
          {quotes.map((q, k) => (
            <button
              key={q.name}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Quote from ${q.name}`}
              aria-pressed={k === i}
              className="flex h-6 min-w-6 items-center justify-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-4 bg-ink" : "w-1.5 bg-wire-strong"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
