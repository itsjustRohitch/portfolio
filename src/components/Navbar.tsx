"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useCursor } from "./CursorContext";

interface NavbarProps {
  onOpenChat: () => void;
}

const NAV_LINKS = [
  { label: "PROJECTS", href: "#projects" },
  { label: "STACK", href: "#stack" },
  { label: "ABOUT", href: "#about" },
];

export function Navbar({ onOpenChat }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setVariant } = useCursor();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b-[3px] border-[#0A0A0A] bg-[#EBF3EB]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          onMouseEnter={() => setVariant("link")}
          onMouseLeave={() => setVariant("default")}
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 border-[2px] border-[#0A0A0A] bg-[#FF5C00] transition-transform duration-150 group-hover:rotate-45"
          />
          <span className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
            {PROFILE.wordmark}
          </span>
          <span className="hidden border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-1.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A] sm:inline-block">
            AI/ML SYS
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => setVariant("link")}
              onMouseLeave={() => setVariant("default")}
              className="px-3 py-1.5 font-mono text-sm font-bold tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#FAFAF7] hover:underline hover:decoration-[#FF5C00] hover:decoration-2 hover:underline-offset-4"
            >
              [ {item.label} ]
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenChat}
            onMouseEnter={() => setVariant("chat")}
            onMouseLeave={() => setVariant("default")}
            className="brutal-btn ml-2 bg-[#B8FF00] px-3.5 py-1.5 text-sm text-[#0A0A0A] hover:bg-[#a9ec00]"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ASK ROHIT</span>
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenChat}
            className="brutal-btn bg-[#B8FF00] px-2.5 py-1.5 text-xs text-[#0A0A0A]"
          >
            ASK ROHIT
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="brutal-btn bg-[#FAFAF7] p-2 text-[#0A0A0A]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="border-t-[3px] border-[#0A0A0A] bg-[#FAFAF7] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-4 py-2.5 font-mono text-sm font-bold tracking-wider text-[#0A0A0A] active:bg-[#FF5C00] active:text-[#FAFAF7]"
              >
                [ {item.label} ]
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
