"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useState } from "react";

type Ctx = { resumeOpen: boolean; openResume: () => void; closeResume: () => void };
const UICtx = createContext<Ctx>({ resumeOpen: false, openResume: () => {}, closeResume: () => {} });
export const useUI = () => useContext(UICtx);

export function Providers({ children }: { children: React.ReactNode }) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  return (
    // reducedMotion="user": Motion drops transform/layout animation when the OS asks for less motion.
    <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}>
      <UICtx.Provider value={{ resumeOpen, openResume, closeResume }}>{children}</UICtx.Provider>
    </MotionConfig>
  );
}
