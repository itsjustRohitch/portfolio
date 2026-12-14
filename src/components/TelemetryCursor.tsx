"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "./CursorContext";

/**
 * Sleek Neo-Brutalist sharp vector pointer cursor (Desktop Only).
 * - Safety Orange (#FF5C00) fill with 2px Pitch Black (#0A0A0A) outline & hard shadow
 * - Morphs into crisp high-contrast pills (INSPECT →, CHAT, EXPLORE) on key targets
 * - Zero React re-renders on mousemove (Framer Motion useMotionValue + useSpring)
 * - Disabled on touch/coarse pointers, prefers-reduced-motion, and text inputs
 */
export function TelemetryCursor() {
  const { variant } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [overInput, setOverInput] = useState(false);
  const visibleRef = React.useRef(false);
  const overInputRef = React.useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 680, damping: 42, mass: 0.3 });
  const springY = useSpring(mouseY, { stiffness: 680, damping: 42, mass: 0.3 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const isTextField = Boolean(
        target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable)
      );
      if (overInputRef.current !== isTextField) {
        overInputRef.current = isTextField;
        setOverInput(isTextField);
      }
    };

    const handleLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible || overInput) return null;

  const isPill =
    variant === "inspect" || variant === "chat" || variant === "hero3d";

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      className={`pointer-events-none fixed left-0 top-0 z-[100] select-none ${
        isPill ? "-translate-x-1/2 -translate-y-1/2" : "-translate-x-[2px] -translate-y-[2px]"
      }`}
    >
      {variant === "inspect" && (
        <motion.div
          initial={{ scale: 0.85, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.12 }}
          className="border-[2px] border-[#0A0A0A] bg-[#FF5C00] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#FAFAF7] shadow-[3px_3px_0px_#0A0A0A]"
        >
          INSPECT →
        </motion.div>
      )}

      {variant === "chat" && (
        <motion.div
          initial={{ scale: 0.85, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.12 }}
          className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A]"
        >
          CHAT
        </motion.div>
      )}

      {variant === "hero3d" && (
        <motion.div
          initial={{ scale: 0.85, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.12 }}
          className="border-[2px] border-[#0A0A0A] bg-[#B8FF00] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A]"
        >
          EXPLORE
        </motion.div>
      )}

      {!isPill && (
        <motion.svg
          width="24"
          height="26"
          viewBox="0 0 24 26"
          fill="none"
          animate={{ scale: variant === "link" ? 1.12 : 1 }}
          transition={{ duration: 0.1 }}
          style={{
            filter: "drop-shadow(2px 2px 0px #0A0A0A)",
          }}
        >
          <path
            d="M2.5 2L20.5 11.8L12.4 13.9L9.2 22.5L2.5 2Z"
            fill={variant === "link" ? "#B8FF00" : "#FF5C00"}
            stroke="#0A0A0A"
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />
        </motion.svg>
      )}
    </motion.div>
  );
}
