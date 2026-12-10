"use client";

import React from "react";
import { ArrowUpRight, Mail, Github, Linkedin, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useCursor } from "./CursorContext";
import { ResumeActionButton } from "./ResumeActionButton";

interface FooterSectionProps {
  onOpenChat: () => void;
}

export function FooterSection({ onOpenChat }: FooterSectionProps) {
  const { setVariant } = useCursor();

  return (
    <footer className="mt-16 border-t-[3px] border-[#0A0A0A] bg-[#FAFAF7]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="brutal-card bg-[#EBF3EB] p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-block border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                STATUS // {PROFILE.availability}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-[#0A0A0A] sm:text-4xl">
                HAVE A PROJECT OR ROLE IN MIND? LET&apos;S CONNECT.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0A0A0A]/80 sm:text-base">
                Open to AI/ML Systems internships, entry-level engineering roles,
                and technical collaborations in RAG, retrieval, and agentic pipelines.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.links.email}`}
                onMouseEnter={() => setVariant("link")}
                onMouseLeave={() => setVariant("default")}
                className="brutal-btn bg-[#FF5C00] px-5 py-3 text-sm text-[#FAFAF7] hover:bg-[#e85300]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.links.email}</span>
              </a>

              <button
                type="button"
                onClick={onOpenChat}
                onMouseEnter={() => setVariant("chat")}
                onMouseLeave={() => setVariant("default")}
                className="brutal-btn bg-[#B8FF00] px-4 py-3 text-sm text-[#0A0A0A]"
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>ASK MINI ROHIT</span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t-[2.5px] border-[#0A0A0A] pt-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FAFAF7] px-4 py-2 text-xs text-[#0A0A0A]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GITHUB ({PROFILE.links.githubHandle})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="brutal-btn bg-[#FAFAF7] px-4 py-2 text-xs text-[#0A0A0A]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LINKEDIN</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <ResumeActionButton
              label="RESUME PDF"
              size="sm"
              showExternalIcon
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-xs font-bold text-[#0A0A0A]/75 sm:flex-row sm:items-center">
          <p>
            © 2026 CHINTA SRI DURGA ROHIT {"//"} ACCELERATED BY AI — NO TEMPLATES HARMED.
          </p>
          <p className="text-[#14532D]">
            {PROFILE.location} {"//"} {PROFILE.timezone}
          </p>
        </div>
      </div>
    </footer>
  );
}
