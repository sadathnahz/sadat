"use client";

import { MotionConfig } from "motion/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user": Motion drops transform/layout animation when the OS asks for less motion.
    <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}>
      {children}
    </MotionConfig>
  );
}
