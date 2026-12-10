"use client";

import React from "react";
import { SKILL_CATEGORIES } from "@/data/skills";

export function SkillsSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Crisp Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-[#0A0A0A] pb-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14532D]">
            02 // PRODUCTION TOOLING
          </p>
          <h2
            id="stack-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl lg:text-[2.6rem]"
          >
            Technical Arsenal
          </h2>
        </div>
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A]/70">
          GROUPED BY REAL USAGE · ZERO ARBITRARY SKILL BARS
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => (
          <article
            key={category.id}
            className="brutal-card brutal-card-interactive flex flex-col p-6"
          >
            <div className="mb-4 border-b-[2.5px] border-[#0A0A0A] pb-3">
              <span className="font-mono text-xs font-bold tracking-widest text-[#14532D]">
                {category.code}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0A0A0A]">
                {category.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#0A0A0A]/75">
                {category.focus}
              </p>
            </div>

            {category.items && (
              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1 font-mono text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-[#B8FF00]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            )}

            {category.groups && (
              <div className="space-y-4">
                {category.groups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
                      {group.label}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1 font-mono text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-[#B8FF00]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
