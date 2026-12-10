"use client";

import React from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useCursor } from "./CursorContext";

interface ResumeActionButtonProps {
  label?: string;
  size?: "sm" | "md";
  showExternalIcon?: boolean;
}

export function ResumeActionButton({
  label = "RESUME PDF",
  size = "md",
  showExternalIcon = false,
}: ResumeActionButtonProps) {
  const { setVariant } = useCursor();
  const sizeClass =
    size === "sm" ? "px-4 py-2 text-xs" : "px-4 py-3 text-sm";

  return (
    <a
      href={PROFILE.links.resumePath}
      download="Chinta_Sri_Durga_Rohit_Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setVariant("link")}
      onMouseLeave={() => setVariant("default")}
      className={`brutal-btn bg-[#FAFAF7] text-[#0A0A0A] ${sizeClass}`}
    >
      <FileText className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
      {showExternalIcon && (
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </a>
  );
}
