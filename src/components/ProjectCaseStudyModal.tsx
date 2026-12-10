"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ArrowDown,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/70 backdrop-blur-[2px]"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.1 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border-[3px] border-[#0A0A0A] bg-[#FAFAF7] shadow-[8px_8px_0px_#0A0A0A]"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b-[3px] border-[#0A0A0A] bg-[#EBF3EB] px-5 py-4 sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-2 py-0.5 font-mono text-xs font-bold text-[#0A0A0A]">
                    {project.code}
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#14532D]">
                    {project.category}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-2xl font-bold text-[#0A0A0A] sm:text-3xl"
                >
                  {project.name}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[#0A0A0A]/80">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="brutal-btn shrink-0 bg-[#FAFAF7] p-2 text-[#0A0A0A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7">
              {/* Problem & What Was Built */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="border-[2.5px] border-[#0A0A0A] bg-[#EBF3EB] p-4">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#14532D]">
                    01 // THE PROBLEM
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/90">
                    {project.problem}
                  </p>
                </div>

                <div className="border-[2.5px] border-[#0A0A0A] bg-[#FAFAF7] p-4">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#14532D]">
                    02 // WHAT WAS BUILT
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/90">
                    {project.whatWasBuilt}
                  </p>
                </div>
              </div>

              {/* Verified Highlights */}
              <div className="mt-5 border-[2.5px] border-[#0A0A0A] bg-[#B8FF00]/30 p-4">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#0A0A0A]">
                  VERIFIED SYSTEM PROPERTIES
                </h3>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-1">
                  {project.verifiedHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-medium text-[#0A0A0A]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Flow */}
              <div className="mt-7">
                <div className="mb-3 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#FF5C00]" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#14532D]">
                    03 // ARCHITECTURE FLOW
                  </h3>
                </div>

                <div className="space-y-2">
                  {project.architecture.map((node, index) => (
                    <div key={node.stage}>
                      <div className="flex flex-col gap-1 border-[2.5px] border-[#0A0A0A] bg-[#FAFAF7] p-3.5 sm:flex-row sm:items-start sm:gap-4">
                        <span className="inline-flex h-7 w-9 shrink-0 items-center justify-center border-[2px] border-[#0A0A0A] bg-[#0A0A0A] font-mono text-xs font-bold text-[#B8FF00]">
                          {node.stage}
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-bold text-[#0A0A0A]">
                            {node.label}
                          </h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#0A0A0A]/80 sm:text-sm">
                            {node.detail}
                          </p>
                        </div>
                      </div>
                      {index < project.architecture.length - 1 && (
                        <div className="flex justify-center py-0.5">
                          <ArrowDown
                            className="h-4 w-4 text-[#0A0A0A]"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Decisions That Matter */}
              <div className="mt-7">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#14532D]">
                  04 // DECISIONS THAT MATTER
                </h3>
                <div className="mt-3 grid gap-3">
                  {project.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="border-[2.5px] border-[#0A0A0A] border-l-[6px] border-l-[#FF5C00] bg-[#FAFAF7] p-4"
                    >
                      <h4 className="font-display text-sm font-bold text-[#0A0A0A]">
                        {decision.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#0A0A0A]/85 sm:text-sm">
                        {decision.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Known Limitations */}
              <div className="mt-7">
                <div className="mb-3 flex items-center gap-2">
                  <AlertTriangle
                    className="h-4 w-4 text-[#FF5C00]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#14532D]">
                    05 // KNOWN LIMITATIONS &amp; TRADE-OFFS
                  </h3>
                </div>
                <ul className="space-y-2 border-[2.5px] border-[#0A0A0A] bg-[#EBF3EB] p-4">
                  {project.limitations.map((lim) => (
                    <li
                      key={lim}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0A0A0A]/90 sm:text-sm"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#0A0A0A]" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-[2px] border-[#0A0A0A] bg-[#FAFAF7] px-2.5 py-1 font-mono text-xs font-bold text-[#0A0A0A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t-[3px] border-[#0A0A0A] bg-[#EBF3EB] px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-[#0A0A0A] px-4 py-2 text-xs text-[#FAFAF7] hover:bg-[#14532D]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GITHUB REPO</span>
                </a>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-btn bg-[#FF5C00] px-4 py-2 text-xs text-[#FAFAF7] hover:bg-[#e65300]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>LIVE DEMO</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A] underline underline-offset-4"
              >
                ESC TO CLOSE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
