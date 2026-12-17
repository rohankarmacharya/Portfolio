"use client";

import { motion, AnimatePresence } from "motion/react";
import React, { useEffect, useRef } from "react";

import type { Project } from "@/types/content";

export type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeydown);
    requestAnimationFrame(() => closeRef.current?.focus());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeydown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel fixed inset-x-4 top-[8vh] bottom-[8vh] z-[71] max-w-[92vw] overflow-y-auto rounded-3xl sm:inset-x-auto sm:left-1/2 sm:w-[38rem] sm:-translate-x-1/2"
          >
            <div className="sticky top-0 z-10 flex justify-end bg-bar p-4 backdrop-blur-sm">
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="m6.4 5-1.4 1.4 5.6 5.6-5.6 5.6L6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6 6.4 5Z" />
                </svg>
              </button>
            </div>

            <div className="px-7 pb-10 sm:px-10">
              <h2 id="project-modal-title" className="mb-4 text-3xl font-semibold tracking-tight">
                {project?.name}
              </h2>
              <p className="mb-6 leading-relaxed text-fg-muted">{project?.context}</p>

              <h3 className="mb-3 font-mono text-xs tracking-[0.15em] text-fg-muted uppercase">
                Architecture highlights
              </h3>
              <div className="mb-6 flex flex-wrap gap-2">
                {project?.highlights.map((h) => (
                  <span key={h} className="rounded-full bg-accent-soft px-3 py-1.5 text-xs text-accent">
                    {h}
                  </span>
                ))}
              </div>

              <h3 className="mb-3 font-mono text-xs tracking-[0.15em] text-fg-muted uppercase">Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project?.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-fg-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
