"use client";

import { AnimatePresence, motion } from "motion/react";
import { certifications, education, experience, person, recognition, socials } from "@/content/site";
import { Dates } from "./Dates";
import { useUI } from "./Providers";
import { useDialog } from "./useDialog";
import { CloseIcon } from "./icons";

export function ResumeDialog() {
  const { resumeOpen, closeResume } = useUI();
  return <AnimatePresence>{resumeOpen && <Panel onClose={closeResume} />}</AnimatePresence>;
}

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useDialog(true, onClose);
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-bg/70 backdrop-blur-md" onClick={onClose} aria-hidden />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 16, filter: "blur(4px)" }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[88vh] w-full max-w-[640px] overflow-y-auto rounded-t-2xl border border-line bg-bg p-6 shadow-2xl sm:rounded-2xl sm:p-10"
      >
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h2 id="resume-title" className="text-[15px] font-medium">
              {person.fullName}
            </h2>
            <p className="text-ink-2">
              {person.role} · {person.location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {person.resumePdf && (
              <a
                href={person.resumePdf}
                download
                className="rounded-full bg-raised px-3.5 py-1.5 text-[13px] font-medium hover:bg-wire-strong"
              >
                Download PDF
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink-2 hover:text-ink"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <ResumeBlock title="Experience">
          {experience.map((e) => (
            <div key={e.company} className="flex justify-between gap-4 py-2">
              <div>
                <p>{e.company}</p>
                <p className="text-ink-2">
                  {e.role}
                  {e.location ? ` · ${e.location}` : ""}
                </p>
              </div>
              <p className="shrink-0 text-ink-3 tabular-nums">
                <Dates value={e.dates} />
              </p>
            </div>
          ))}
        </ResumeBlock>

        <ResumeBlock title="Recognition & certifications">
          {recognition.map((r) => (
            <div key={r.title} className="flex justify-between gap-4 py-1">
              <p>
                {r.title} <span className="text-ink-2">· {r.detail}</span>
              </p>
              <p className="shrink-0 text-ink-3">{r.dates}</p>
            </div>
          ))}
          {certifications.map((c) => (
            <div key={c.title} className="flex justify-between gap-4 py-1">
              <p>
                {c.title} <span className="text-ink-2">· {c.issuer}</span>
              </p>
              <p className="shrink-0 text-ink-3">{c.year}</p>
            </div>
          ))}
        </ResumeBlock>

        <ResumeBlock title="Education">
          {education.map((e) => (
            <div key={e.school} className="flex justify-between py-1">
              <p>
                {e.school} <span className="text-ink-2">· {e.detail}</span>
              </p>
              <p className="text-ink-3">{e.year}</p>
            </div>
          ))}
        </ResumeBlock>

        <ResumeBlock title="Elsewhere">
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {Object.values(socials).map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="link text-ink-2">
                {s.label}
              </a>
            ))}
          </p>
        </ResumeBlock>

        {!person.resumePdf && (
          <p className="mt-6 rounded-lg border border-dashed border-wire-strong p-3 text-[12px] text-ink-3">
            Placeholder: add a PDF to <code className="font-mono">/public</code> and set{" "}
            <code className="font-mono">person.resumePdf</code> to show a download button.
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

function ResumeBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-5 first-of-type:border-t-0 first-of-type:pt-0">
      <h3 className="mb-2 text-[13px] text-ink-3">{title}</h3>
      {children}
    </section>
  );
}
