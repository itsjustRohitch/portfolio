"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowUpRight, FileText, Mail, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useCursor } from "./CursorContext";

interface ResumeActionButtonProps {
  label?: string;
  size?: "sm" | "md";
  showExternalIcon?: boolean;
}

/**
 * Checks whether /resume.pdf exists before opening it so visitors never hit a 404 page.
 * If /resume.pdf is not uploaded yet, displays a crisp Neo-Brutalist popover with a 1-click email CTA.
 */
export function ResumeActionButton({
  label = "RESUME",
  size = "md",
  showExternalIcon = false,
}: ResumeActionButtonProps) {
  const { setVariant } = useCursor();
  const [checking, setChecking] = useState(false);
  const [showUnavailable, setShowUnavailable] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showUnavailable) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setShowUnavailable(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowUnavailable(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [showUnavailable]);

  const handleClick = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const res = await fetch(PROFILE.links.resumePath, { method: "HEAD" });
      if (res.ok) {
        window.open(PROFILE.links.resumePath, "_blank", "noopener,noreferrer");
        setShowUnavailable(false);
      } else {
        setShowUnavailable(true);
      }
    } catch {
      setShowUnavailable(true);
    } finally {
      setChecking(false);
    }
  };

  const sizeClass =
    size === "sm" ? "px-4 py-2 text-xs" : "px-4 py-3 text-sm";

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={checking}
        onMouseEnter={() => setVariant("link")}
        onMouseLeave={() => setVariant("default")}
        className={`brutal-btn bg-[#FAFAF7] text-[#0A0A0A] ${sizeClass}`}
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        <span>{checking ? "CHECKING..." : label}</span>
        {showExternalIcon && (
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      {showUnavailable && (
        <div
          role="status"
          className="absolute left-0 top-full z-30 mt-2 w-72 border-[3px] border-[#0A0A0A] bg-[#FAFAF7] p-3.5 shadow-[5px_5px_0px_#0A0A0A]"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="border border-[#0A0A0A] bg-[#B8FF00] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A]">
              RESUME // ON REQUEST
            </span>
            <button
              type="button"
              aria-label="Dismiss resume notice"
              onClick={() => setShowUnavailable(false)}
              className="text-[#0A0A0A] hover:text-[#FF5C00]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#0A0A0A]/85">
            The latest PDF is being refreshed. Request a direct copy via email:
          </p>
          <a
            href={`mailto:${PROFILE.links.email}?subject=Resume%20Request%20%E2%80%94%20Chinta%20Sri%20Durga%20Rohit`}
            className="brutal-btn mt-2.5 w-full bg-[#FF5C00] px-3 py-1.5 text-[11px] text-[#FAFAF7]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>REQUEST RESUME PDF</span>
          </a>
        </div>
      )}
    </div>
  );
}
