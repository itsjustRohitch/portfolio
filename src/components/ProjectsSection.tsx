"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  FlaskConical,
  Github,
} from "lucide-react";
import {
  PROJECTS,
  LAB_ARCHIVE_PROJECTS,
  type ProjectCaseStudy,
} from "@/data/projects";
import { useCursor } from "./CursorContext";
import {
  FlagshipIsometricIcon,
  PipelineSchematic2D,
  TwoStageSchematic2D,
  SparseBayesianSchematic2D,
  NanoSlmSchematic2D,
} from "./ProjectVisuals";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { setVariant } = useCursor();

  const activeProject = PROJECTS[activeIndex];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Crisp Section Header + Neo-Brutalist Project Selector Controls */}
      <div className="mb-8 flex flex-col justify-between gap-5 border-b-[3px] border-[#0A0A0A] pb-5 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14532D]">
            03 // PROOF OF WORK
          </p>
          <h2
            id="projects-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl lg:text-[2.6rem]"
          >
            Featured Systems
          </h2>
        </div>

        {/* Selector Dropdown + Prev / Next Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Custom Neo-Brutalist Selector Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((o) => !o)}
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="flex min-w-[260px] items-center justify-between gap-3 border-[3px] border-[#0A0A0A] bg-[#FAFAF7] px-3.5 py-2.5 font-mono text-xs font-bold text-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_#0A0A0A] sm:min-w-[300px]"
            >
              <span className="truncate">
                {activeProject.code} — {activeProject.name}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform ${
                  dropdownOpen ? "rotate-180 text-[#FF5C00]" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <ul
                role="listbox"
                aria-label="Select featured system"
                className="absolute left-0 right-0 z-30 mt-2 border-[3px] border-[#0A0A0A] bg-[#FAFAF7] shadow-[5px_5px_0px_#0A0A0A]"
              >
                {PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={project.id} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 border-b-[2px] border-[#0A0A0A] px-3.5 py-2.5 text-left font-mono text-xs font-bold last:border-b-0 ${
                          isActive
                            ? "bg-[#FF5C00] text-[#FAFAF7]"
                            : "bg-[#FAFAF7] text-[#0A0A0A] hover:bg-[#B8FF00]"
                        }`}
                      >
                        <span className="truncate">
                          {project.code} — {project.name}
                        </span>
                        {isActive && (
                          <span className="shrink-0 text-[10px]">ACTIVE</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Prev / Next Quick Switch Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous flagship system"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FAFAF7] px-3 py-2.5 text-xs text-[#0A0A0A] hover:bg-[#B8FF00]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PREV</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next flagship system"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FAFAF7] px-3 py-2.5 text-xs text-[#0A0A0A] hover:bg-[#B8FF00]"
            >
              <span>NEXT</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Single Full-Width Project Spotlight Card */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeProject.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.16 }}
          onClick={() => onSelectProject(activeProject)}
          onMouseEnter={() => setVariant("inspect")}
          onMouseLeave={() => setVariant("default")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectProject(activeProject);
            }
          }}
          className="brutal-card brutal-card-interactive group cursor-pointer p-6 sm:p-8"
        >
          {/* Top Row: Meta + Title + Visual Badge */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="border-[2px] border-[#0A0A0A] bg-[#FF5C00] px-2.5 py-0.5 font-mono text-xs font-bold text-[#FAFAF7]">
                  {activeProject.code}
                </span>
                <span className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0A0A0A]">
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs font-bold text-[#0A0A0A]/65">
                  0{activeIndex + 1} / 0{PROJECTS.length}
                </span>
                {activeProject.liveDemoUrl && (
                  <span className="font-mono text-xs font-bold text-[#14532D]">
                    ● LIVE DEPLOYED
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#0A0A0A] sm:text-3xl">
                {activeProject.name}
              </h3>
              <p className="mt-1 font-mono text-sm font-bold text-[#14532D]">
                {activeProject.subtitle}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#0A0A0A]/85 sm:text-base">
                {activeProject.problem}
              </p>

              {/* Inline 4-Stage Architectural Flow */}
              <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
                {activeProject.flowBadges.map((stage, i) => (
                  <React.Fragment key={stage}>
                    <span className="border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1 text-[#0A0A0A]">
                      {stage}
                    </span>
                    {i < activeProject.flowBadges.length - 1 && (
                      <span aria-hidden="true" className="text-[#FF5C00]">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Project Visual Badge */}
            <div className="flex shrink-0 flex-col items-start gap-2.5 lg:w-72 lg:items-end">
              {activeProject.id === "resourcescout" ? (
                <>
                  <FlagshipIsometricIcon />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
                    PYDANTIC + URL GROUNDING GATE
                  </span>
                </>
              ) : (
                <div className="w-full">
                  {activeProject.id === "job-scout" && <PipelineSchematic2D />}
                  {activeProject.id === "stylist-ai" && <TwoStageSchematic2D />}
                  {activeProject.id === "steam-recommender" && (
                    <SparseBayesianSchematic2D />
                  )}
                  {activeProject.id === "mini-rohit-slm" && (
                    <NanoSlmSchematic2D />
                  )}
                  <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#14532D] lg:text-right">
                    SYSTEM ARCHITECTURE SCHEMATIC
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Decisions That Matter Preview */}
          <div className="mt-6 grid gap-3.5 md:grid-cols-2">
            {activeProject.decisions.map((decision) => (
              <div
                key={decision.title}
                className="border-[2px] border-[#0A0A0A] border-l-[5px] border-l-[#FF5C00] bg-[#EBF3EB]/70 p-3.5"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#14532D]">
                  DECISION THAT MATTERS
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#0A0A0A]">
                  {decision.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#0A0A0A]/80">
                  {decision.rationale}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Bar: Verified Stack + Links + Case Study Trigger */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t-[2.5px] border-[#0A0A0A] pt-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="border-[1.5px] border-[#0A0A0A] bg-[#FAFAF7] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0A0A0A]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="brutal-btn bg-[#FAFAF7] px-3.5 py-2 text-xs text-[#0A0A0A]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GITHUB REPO</span>
              </a>
              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="brutal-btn bg-[#B8FF00] px-3.5 py-2 text-xs text-[#0A0A0A]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LIVE DEMO</span>
                </a>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectProject(activeProject);
                }}
                className="brutal-btn bg-[#FF5C00] px-4 py-2 text-xs text-[#FAFAF7] hover:bg-[#e55200]"
              >
                <span>CASE STUDY</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      {/* Engineering Lab & Learning Archive */}
      <div id="engineering-lab" className="mt-16 scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-[#0A0A0A] pb-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14532D]">
              04 // R&amp;D PROTOTYPES &amp; RESEARCH
            </p>
            <h3 className="mt-1.5 flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
              <FlaskConical
                className="h-6 w-6 text-[#FF5C00]"
                aria-hidden="true"
              />
              <span>Engineering Lab &amp; Learning Archive</span>
            </h3>
          </div>
          <span className="border-[2px] border-[#0A0A0A] bg-[#FAFAF7] px-2.5 py-1 font-mono text-[11px] font-bold text-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A]">
            TRANSPARENT R&amp;D &amp; LESSONS LEARNED
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {LAB_ARCHIVE_PROJECTS.map((lab, idx) => (
            <article
              key={lab.id}
              className={`brutal-card flex flex-col justify-between p-5 sm:p-6 ${
                idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border-[2px] border-[#0A0A0A] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] font-bold text-[#B8FF00]">
                      {lab.code}
                    </span>
                    <span className="border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2 py-0.5 font-mono text-[10px] font-bold text-[#14532D]">
                      {lab.status}
                    </span>
                  </div>
                  <a
                    href={lab.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setVariant("link")}
                    onMouseLeave={() => setVariant("default")}
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0A0A0A] underline decoration-[#FF5C00] decoration-2 underline-offset-4 hover:text-[#FF5C00]"
                  >
                    <span>REPO</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <h4 className="mt-3 font-display text-lg font-bold text-[#0A0A0A]">
                  {lab.name}
                </h4>
                <p className="font-mono text-xs font-bold text-[#14532D]">
                  {lab.category}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0A0A0A]/85">
                  {lab.whatWasBuilt}
                </p>

                {lab.lessonsLearned && lab.lessonsLearned.length > 0 && (
                  <div className="mt-4 space-y-2 border-t-[2px] border-[#0A0A0A]/20 pt-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
                      KEY ENGINEERING LESSONS LEARNED
                    </p>
                    {lab.lessonsLearned.map((lesson) => (
                      <div
                        key={lesson.title}
                        className="border-l-[3px] border-[#FF5C00] bg-[#EBF3EB] px-3 py-2"
                      >
                        <p className="font-display text-xs font-bold text-[#0A0A0A]">
                          {lesson.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#0A0A0A]/80">
                          {lesson.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {lab.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#0A0A0A] bg-[#EBF3EB] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0A0A0A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
