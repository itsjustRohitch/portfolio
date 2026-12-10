"use client";

import React from "react";
import { ArrowRight, Github, Linkedin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useCursor } from "./CursorContext";
import { Hero3DContainer } from "./Hero3DContainer";
import { ResumeActionButton } from "./ResumeActionButton";

interface HeroSectionProps {
  onOpenChat: () => void;
  onSelectProjectById: (projectId: string) => void;
}

export function HeroSection({
  onOpenChat,
  onSelectProjectById,
}: HeroSectionProps) {
  const { setVariant } = useCursor();

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column — Identity, Pitch, CTAs, Mini Rohit Prompt Bar */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 border-[2.5px] border-[#0A0A0A] bg-[#FAFAF7] px-3 py-1 font-mono text-xs font-bold shadow-[3px_3px_0px_#0A0A0A]">
            <span className="h-2.5 w-2.5 bg-[#B8FF00] ring-1 ring-[#0A0A0A]" />
            <span className="text-[#0A0A0A]">{PROFILE.role.toUpperCase()}</span>
            <span className="text-[#0A0A0A]/40">|</span>
            <span className="text-[#14532D]">{PROFILE.location}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-[3.25rem]">
            {PROFILE.name}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0A0A0A]/85 sm:text-lg">
            {PROFILE.pitch}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FF5C00] px-5 py-3 text-sm text-[#FAFAF7] hover:bg-[#e55200]"
            >
              <span>VIEW WORK</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FAFAF7] px-4 py-3 text-sm text-[#0A0A0A]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GITHUB</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FAFAF7] px-4 py-3 text-sm text-[#0A0A0A]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LINKEDIN</span>
            </a>

            <ResumeActionButton label="RESUME PDF" size="md" />
          </div>

          {/* Subtle Mini Rohit Prompt Bar */}
          <button
            type="button"
            onClick={onOpenChat}
            onMouseEnter={() => setVariant("chat")}
            onMouseLeave={() => setVariant("default")}
            className="brutal-card brutal-card-interactive group mt-7 flex w-full max-w-xl items-center justify-between gap-3 px-4 py-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center border-[2px] border-[#0A0A0A] bg-[#B8FF00] text-[#0A0A0A]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
                  MINI ROHIT // GROUNDED ASSISTANT
                </span>
                <span className="text-sm font-medium text-[#0A0A0A]">
                  Ask about my projects, RAG stack, or architecture decisions
                </span>
              </div>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#FF5C00] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Right Column — Interactive 3D System Topology Graph */}
        <div className="lg:col-span-6">
          <Hero3DContainer onSelectProjectById={onSelectProjectById} />
        </div>
      </div>
    </section>
  );
}
