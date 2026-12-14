"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Interactive CSS 3D / isometric Framer Motion icon for the ResourceScout flagship card.
 * Keeps WebGL budget reserved strictly for the Hero SYSTEM // TOPOLOGY centerpiece.
 */
export function FlagshipIsometricIcon() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="relative flex h-24 w-24 shrink-0 items-center justify-center border-[2.5px] border-[#0A0A0A] bg-[#EBF3EB] shadow-[4px_4px_0px_#0A0A0A]"
      style={{ perspective: 420 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="h-20 w-20"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                rotateY: [0, 12, 0, -12, 0],
                rotateX: [0, -8, 0, 8, 0],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <polygon
          points="50,10 86,30 50,50 14,30"
          fill="#B8FF00"
          stroke="#0A0A0A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="14,30 50,50 50,88 14,68"
          fill="#FAFAF7"
          stroke="#0A0A0A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="86,30 50,50 50,88 86,68"
          fill="#FF5C00"
          stroke="#0A0A0A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle
          cx="50"
          cy="50"
          r="9"
          fill="#0A0A0A"
          stroke="#FAFAF7"
          strokeWidth="2.5"
        />
        <circle cx="50" cy="50" r="3.5" fill="#B8FF00" />
        <circle cx="50" cy="10" r="3.5" fill="#0A0A0A" />
        <circle cx="86" cy="30" r="3.5" fill="#0A0A0A" />
        <circle cx="14" cy="30" r="3.5" fill="#0A0A0A" />
        <circle cx="50" cy="88" r="3.5" fill="#0A0A0A" />
      </motion.svg>
    </motion.div>
  );
}

/**
 * Custom 2D technical schematic for Job-Scout (6 Feeds -> SQLite -> Gemma3 -> TG/FastAPI)
 */
export function PipelineSchematic2D() {
  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-full items-center justify-between border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1.5"
    >
      <svg viewBox="0 0 280 48" className="h-full w-full">
        <rect x="4" y="8" width="52" height="32" fill="#FAFAF7" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="30" y="21" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          6 FEEDS
        </text>
        <text x="30" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          6H CRON
        </text>

        <line x1="56" y1="24" x2="72" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="72" y="8" width="64" height="32" fill="#B8FF00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="104" y="21" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          SQLITE 3
        </text>
        <text x="104" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          &gt;=70 FILTER
        </text>

        <line x1="136" y1="24" x2="152" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="152" y="8" width="56" height="32" fill="#FAFAF7" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="180" y="21" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          GEMMA 3
        </text>
        <text x="180" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          OLLAMA
        </text>

        <line x1="208" y1="24" x2="224" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="224" y="8" width="52" height="32" fill="#FF5C00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="250" y="21" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#FAFAF7">
          TG C2
        </text>
        <text x="250" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#FAFAF7">
          FASTAPI
        </text>
      </svg>
    </div>
  );
}

/**
 * Custom 2D technical schematic for Stylist AI (OpenCV/CLIP -> FAISS IndexFlatIP -> Harmonizer)
 */
export function TwoStageSchematic2D() {
  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-full items-center justify-between border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1.5"
    >
      <svg viewBox="0 0 280 48" className="h-full w-full">
        <rect x="4" y="8" width="60" height="32" fill="#FAFAF7" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="34" y="21" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          OPENCV
        </text>
        <text x="34" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          CLIP 512D
        </text>

        <line x1="64" y1="24" x2="80" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="80" y="8" width="84" height="32" fill="#B8FF00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="122" y="21" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          FAISS FLATIP
        </text>
        <text x="122" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          EXACT RECALL
        </text>

        <line x1="164" y1="24" x2="180" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="180" y="8" width="96" height="32" fill="#FF5C00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="228" y="21" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#FAFAF7">
          HARMONIZER
        </text>
        <text x="228" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#FAFAF7">
          35/30/20/15%
        </text>
      </svg>
    </div>
  );
}

/**
 * Custom 2D technical schematic for Steam Recommender (40K TF-IDF -> Bayesian Smoothing -> Novelty)
 */
export function SparseBayesianSchematic2D() {
  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-full items-center justify-between border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1.5"
    >
      <svg viewBox="0 0 280 48" className="h-full w-full">
        <rect x="4" y="8" width="68" height="32" fill="#FAFAF7" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="38" y="21" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          40K TF-IDF
        </text>
        <text x="38" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          3X TAG / 2X GEN
        </text>

        <line x1="72" y1="24" x2="88" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="88" y="8" width="84" height="32" fill="#B8FF00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="130" y="21" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          BAYESIAN
        </text>
        <text x="130" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          (P+25)/(T+30)
        </text>

        <line x1="172" y1="24" x2="188" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="188" y="8" width="88" height="32" fill="#FF5C00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="232" y="21" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="800" fill="#FAFAF7">
          NOVELTY DIAL
        </text>
        <text x="232" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#FAFAF7">
          TAG EXPLAIN
        </text>
      </svg>
    </div>
  );
}

/**
 * Custom 2D technical schematic for Mini Rohit Nano-SLM (SmolLM2-135M -> LoRA SFT -> Q4_K_M -> wllama WASM)
 */
export function NanoSlmSchematic2D() {
  return (
    <div
      aria-hidden="true"
      className="flex h-16 w-full items-center justify-between border-[2px] border-[#0A0A0A] bg-[#EBF3EB] px-2.5 py-1.5"
    >
      <svg viewBox="0 0 280 48" className="h-full w-full">
        <rect x="4" y="8" width="66" height="32" fill="#FAFAF7" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="37" y="21" textAnchor="middle" fontSize="6.8" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          SMOLLM2-135M
        </text>
        <text x="37" y="32" textAnchor="middle" fontSize="6.2" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          LORA r=16 a=32
        </text>

        <line x1="70" y1="24" x2="86" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="86" y="8" width="84" height="32" fill="#B8FF00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="128" y="21" textAnchor="middle" fontSize="7.2" fontFamily="monospace" fontWeight="800" fill="#0A0A0A">
          Q4_K_M GGUF
        </text>
        <text x="128" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0A0A0A">
          98.87 MiB
        </text>

        <line x1="170" y1="24" x2="186" y2="24" stroke="#0A0A0A" strokeWidth="2.5" />

        <rect x="186" y="8" width="90" height="32" fill="#FF5C00" stroke="#0A0A0A" strokeWidth="2.5" />
        <text x="231" y="21" textAnchor="middle" fontSize="7.2" fontFamily="monospace" fontWeight="800" fill="#FAFAF7">
          WLLAMA WASM
        </text>
        <text x="231" y="32" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#FAFAF7">
          5/6 UNSEEN
        </text>
      </svg>
    </div>
  );
}
