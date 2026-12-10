"use client";

import React, { useState } from "react";
import { BadgeCheck, GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Crisp Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-[#0A0A0A] pb-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#14532D]">
            01 // ENGINEERING FOCUS
          </p>
          <h2
            id="about-heading"
            className="mt-1.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl lg:text-[2.6rem]"
          >
            About &amp; Background
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 border-[2.5px] border-[#0A0A0A] bg-[#FAFAF7] px-3 py-1.5 font-mono text-xs font-bold text-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A]">
          <MapPin className="h-3.5 w-3.5 text-[#FF5C00]" aria-hidden="true" />
          <span>
            {PROFILE.location} · {PROFILE.timezone}
          </span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Core Summary + Neo-Brutalist Framed 8-Bit Portrait */}
        <div className="brutal-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b-[2px] border-[#0A0A0A] pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#14532D]">
                PROFILE // BRIEF
              </span>
              <span className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0A0A0A]">
                {PROFILE.availability}
              </span>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              {/* Neo-Brutalist 8-Bit Portrait Badge */}
              <div className="shrink-0">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden border-[3px] border-[#0A0A0A] bg-[#EBF3EB] shadow-[4px_4px_0_#0A0A0A] sm:h-32 sm:w-32">
                  {!imgError ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src="/rohit_8_bit_style.png"
                      alt="Chinta Sri Durga Rohit"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-[center_35%]"
                    />
                  ) : (
                    <div
                      aria-label="Rohit Chinta monogram"
                      className="flex h-full w-full flex-col items-center justify-center bg-[#B8FF00] text-[#0A0A0A]"
                    >
                      <span className="font-display text-3xl font-bold tracking-tight">
                        RC
                      </span>
                      <span className="mt-0.5 font-mono text-[9px] font-bold uppercase tracking-widest">
                        ROHIT CH.
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-2.5 flex items-center justify-between border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A]">
                  <span>ID // ROHIT</span>
                  <span className="h-2 w-2 bg-[#FF5C00]" />
                </div>
              </div>

              {/* Bio Copy */}
              <div className="space-y-3.5 text-[15px] leading-relaxed text-[#0A0A0A]/90">
                {PROFILE.about.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education & Certifications Only */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Education Card (3 institutions, no CGPA) */}
          <div className="brutal-card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2 border-b-[2px] border-[#0A0A0A] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#14532D]">
              <GraduationCap
                className="h-4 w-4 text-[#FF5C00]"
                aria-hidden="true"
              />
              <span>EDUCATION</span>
            </div>
            <ul className="space-y-3.5">
              {PROFILE.education.map((edu, idx) => (
                <li
                  key={edu.institution}
                  className={`border-l-[3px] pl-3.5 ${
                    idx === 0 ? "border-[#FF5C00]" : "border-[#0A0A0A]"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0A0A0A] sm:text-[15px]">
                      {edu.institution}
                    </h3>
                    <span className="border border-[#0A0A0A] bg-[#EBF3EB] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#0A0A0A]/80">
                    {edu.degree}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications Card */}
          <div className="brutal-card p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2 border-b-[2px] border-[#0A0A0A] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#14532D]">
              <BadgeCheck
                className="h-4 w-4 text-[#FF5C00]"
                aria-hidden="true"
              />
              <span>CERTIFICATIONS</span>
            </div>
            <ul className="space-y-3">
              {PROFILE.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="border-l-[3px] border-[#0A0A0A] pl-3.5"
                >
                  <span className="block font-display text-sm font-bold text-[#0A0A0A]">
                    {cert.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-bold text-[#14532D]">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
