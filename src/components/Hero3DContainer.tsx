"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useCursor } from "./CursorContext";
import { TOPOLOGY_NODES, type TopologyNodeSpec } from "@/data/topology";

const Hero3DCanvas = dynamic(() => import("./Hero3DCanvas"), {
  ssr: false,
  loading: () => null,
});

interface Hero3DContainerProps {
  onSelectProjectById: (projectId: string) => void;
}

/**
 * Interactive Static SVG Topology Fallback for mobile, low-power, or prefers-reduced-motion.
 */
function StaticTopologyFallback({
  hoveredId,
  onHoverNode,
  onSelectNode,
}: {
  hoveredId: string | null;
  onHoverNode: (node: TopologyNodeSpec | null) => void;
  onSelectNode: (nodeId: string) => void;
}) {
  const coords: Record<string, { x: number; y: number }> = {
    resourcescout: { x: 76, y: 66 },
    "job-scout": { x: 284, y: 66 },
    "stylist-ai": { x: 76, y: 174 },
    "steam-recommender": { x: 284, y: 174 },
    "mini-rohit-slm": { x: 180, y: 24 },
    ainsights: { x: 180, y: 218 },
  };
  const cx = 180;
  const cy = 120;

  return (
    <div className="flex h-full w-full items-center justify-center p-3">
      <svg
        viewBox="0 0 360 245"
        className="h-full max-h-[270px] w-full"
        role="img"
        aria-label="Interactive System Topology Graph connecting Rohit Core to ResourceScout, Job-Scout, Stylist AI, Steam Recommender, and AInsights R&D"
      >
        {/* Clean Spokes (no overlapping midpoint boxes) */}
        {TOPOLOGY_NODES.map((node) => {
          const pt = coords[node.id];
          const isHighlighted = hoveredId === node.id;
          return (
            <line
              key={`svg-edge-${node.id}`}
              x1={cx}
              y1={cy}
              x2={pt.x}
              y2={pt.y}
              stroke={isHighlighted ? "#FF5C00" : "#0A0A0A"}
              strokeWidth={isHighlighted ? 3 : 2}
              strokeDasharray={node.isLab ? "5 4" : undefined}
            />
          );
        })}

        {/* Central Core Node */}
        <rect
          x={cx - 46}
          y={cy - 15}
          width="92"
          height="30"
          fill="#0A0A0A"
          stroke="#FF5C00"
          strokeWidth="2.5"
        />
        <text
          x={cx}
          y={cy + 3.5}
          textAnchor="middle"
          fontSize="9.5"
          fontFamily="monospace"
          fontWeight="800"
          fill="#B8FF00"
        >
          ROHIT // CORE
        </text>

        {/* Project Nodes */}
        {TOPOLOGY_NODES.map((node) => {
          const pt = coords[node.id];
          const isHovered = hoveredId === node.id;
          return (
            <g
              key={`svg-node-${node.id}`}
              className="cursor-pointer"
              onMouseEnter={() => onHoverNode(node)}
              onMouseLeave={() => onHoverNode(null)}
              onClick={() => onSelectNode(node.id)}
            >
              <rect
                x={pt.x - 56}
                y={pt.y - 16}
                width="112"
                height="32"
                fill={
                  isHovered ? "#FF5C00" : node.isLab ? "#EBF3EB" : "#B8FF00"
                }
                stroke="#0A0A0A"
                strokeWidth="2.5"
              />
              <text
                x={pt.x}
                y={pt.y + 3.5}
                textAnchor="middle"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="800"
                fill={isHovered ? "#FAFAF7" : "#0A0A0A"}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function Hero3DContainer({ onSelectProjectById }: Hero3DContainerProps) {
  const { setVariant } = useCursor();
  const [enableWebGL, setEnableWebGL] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<TopologyNodeSpec | null>(null);
  const pointerOffset = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isSmallScreen = window.innerWidth < 768;

    if (prefersReduced || isCoarsePointer || isSmallScreen) {
      setEnableWebGL(false);
      return;
    }

    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (gl) {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        const timer = window.setTimeout(() => setEnableWebGL(true), 120);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setEnableWebGL(false);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerOffset.current = { x: nx, y: ny, active: true };
  };

  const handleMouseLeave = () => {
    pointerOffset.current = { x: 0, y: 0, active: false };
    setHoveredNode(null);
    setVariant("default");
  };

  const handleNodeSelect = (nodeId: string) => {
    if (nodeId === "ainsights") {
      document.body.style.overflow = "";
      const labEl = document.getElementById("engineering-lab");
      labEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    onSelectProjectById(nodeId);
  };

  return (
    <div
      onMouseEnter={() => setVariant("hero3d")}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="brutal-card telemetry-grid relative flex h-[370px] w-full flex-col overflow-hidden bg-[#FAFAF7] sm:h-[420px] lg:h-[440px]"
    >
      {/* Top Telemetry Bar */}
      <div className="z-10 flex items-center justify-between border-b-[2.5px] border-[#0A0A0A] bg-[#EBF3EB] px-4 py-2 font-mono text-xs font-bold">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 border border-[#0A0A0A] bg-[#FF5C00]" />
          <span>SYSTEM // TOPOLOGY</span>
        </div>
        <span className="border border-[#0A0A0A] bg-[#B8FF00] px-2 py-0.5 text-[10px] text-[#0A0A0A]">
          {enableWebGL ? "3D GRAPH · CLICK NODES" : "2D GRAPH · CLICK NODES"}
        </span>
      </div>

      {/* 3D Interactive Topology Canvas or Interactive 2D SVG Fallback */}
      <div className="relative flex-1">
        {enableWebGL ? (
          <Hero3DCanvas
            pointerOffset={pointerOffset}
            hoveredId={hoveredNode?.id ?? null}
            onHoverNode={setHoveredNode}
            onSelectNode={handleNodeSelect}
          />
        ) : (
          <StaticTopologyFallback
            hoveredId={hoveredNode?.id ?? null}
            onHoverNode={setHoveredNode}
            onSelectNode={handleNodeSelect}
          />
        )}

        {/* Crisp Telemetry Tooltip on Node Hover */}
        {hoveredNode && (
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 border-[2.5px] border-[#0A0A0A] bg-[#FAFAF7] p-3 shadow-[4px_4px_0px_#0A0A0A]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="border border-[#0A0A0A] bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#B8FF00]">
                  {hoveredNode.code}
                </span>
                <span className="font-display text-sm font-bold text-[#0A0A0A]">
                  {hoveredNode.label}
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold text-[#FF5C00]">
                {hoveredNode.actionLabel}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#0A0A0A]/80">
              {hoveredNode.category}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {hoveredNode.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#0A0A0A] bg-[#EBF3EB] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0A0A0A]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="z-10 flex items-center justify-between border-t-[2.5px] border-[#0A0A0A] bg-[#FAFAF7] px-4 py-2 font-mono text-[11px] font-bold text-[#0A0A0A]/80">
        <span>NODES: 5 FLAGSHIP + 1 R&amp;D LAB</span>
        <span className="text-[#14532D]">
          {hoveredNode ? `ACTIVE: ${hoveredNode.code}` : "HOVER OR CLICK NODE"}
        </span>
      </div>
    </div>
  );
}
