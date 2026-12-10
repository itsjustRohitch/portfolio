"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { TOPOLOGY_NODES, type TopologyNodeSpec } from "@/data/topology";

// Secondary cross-system edges between projects sharing FastAPI
const CROSS_EDGES: { from: string; to: string }[] = [
  { from: "job-scout", to: "ainsights" },
  { from: "stylist-ai", to: "ainsights" },
];

export interface TopologyCanvasProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  hoveredId: string | null;
  onHoverNode: (node: TopologyNodeSpec | null) => void;
  onSelectNode: (nodeId: string) => void;
}

interface TopologySceneInternalProps extends TopologyCanvasProps {
  labelRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
}

function TopologyScene({
  pointerOffset,
  hoveredId,
  onHoverNode,
  onSelectNode,
  labelRefs,
}: TopologySceneInternalProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const tempVec = useMemo(() => new THREE.Vector3(), []);

  const nodeMap = useMemo(
    () => new Map(TOPOLOGY_NODES.map((n) => [n.id, n])),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = pointerOffset.current.active
        ? pointerOffset.current.y * 0.26
        : Math.sin(t * 0.45) * 0.08;
      const targetY = pointerOffset.current.active
        ? pointerOffset.current.x * 0.36
        : Math.cos(t * 0.35) * 0.12;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.07
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.07
      );

      // Ensure world matrix is current before projecting 3D coordinates to 2D DOM overlays
      groupRef.current.updateMatrixWorld();

      // Project central ROHIT // CORE label
      const coreEl = labelRefs.current["core"];
      if (coreEl) {
        tempVec.set(0, 0.58, 0).applyMatrix4(groupRef.current.matrixWorld);
        tempVec.project(state.camera);
        coreEl.style.left = `${(tempVec.x * 0.5 + 0.5) * 100}%`;
        coreEl.style.top = `${(-tempVec.y * 0.5 + 0.5) * 100}%`;
        coreEl.style.opacity = "1";
      }

      // Project each project node label
      for (const node of TOPOLOGY_NODES) {
        const el = labelRefs.current[node.id];
        if (!el) continue;
        const yOffset = node.isLab ? -0.36 : 0.36;
        tempVec
          .set(node.position[0], node.position[1] + yOffset, node.position[2])
          .applyMatrix4(groupRef.current.matrixWorld);
        tempVec.project(state.camera);
        el.style.left = `${(tempVec.x * 0.5 + 0.5) * 100}%`;
        el.style.top = `${(-tempVec.y * 0.5 + 0.5) * 100}%`;
        el.style.opacity = "1";
      }
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Hub: ROHIT // CORE */}
      <group position={[0, 0.06, 0]}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#0A0A0A" roughness={0.35} />
        </mesh>
        <mesh scale={1.18}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshBasicMaterial color="#FF5C00" wireframe />
        </mesh>
      </group>

      {/* Primary Spokes: Core -> Each System Node */}
      {TOPOLOGY_NODES.map((node) => {
        const isHighlighted = hoveredId === node.id;
        const isDimmed = hoveredId !== null && hoveredId !== node.id;

        return (
          <Line
            key={`spoke-${node.id}`}
            points={[
              [0, 0.06, 0],
              node.position,
            ]}
            color={isHighlighted ? "#FF5C00" : isDimmed ? "#9CA3AF" : "#0A0A0A"}
            lineWidth={isHighlighted ? 3 : 1.75}
            dashed={node.isLab}
            dashSize={0.12}
            gapSize={0.08}
          />
        );
      })}

      {/* Secondary Cross-System Edges */}
      {CROSS_EDGES.map((edge) => {
        const a = nodeMap.get(edge.from);
        const b = nodeMap.get(edge.to);
        if (!a || !b) return null;
        const isHighlighted = hoveredId === edge.from || hoveredId === edge.to;

        return (
          <Line
            key={`${edge.from}-${edge.to}`}
            points={[a.position, b.position]}
            color={isHighlighted ? "#14532D" : "#0A0A0A"}
            lineWidth={isHighlighted ? 2.2 : 1}
            transparent
            opacity={isHighlighted ? 0.95 : 0.28}
            dashed
            dashSize={0.1}
            gapSize={0.1}
          />
        );
      })}

      {/* Interactive 3D Project Nodes */}
      {TOPOLOGY_NODES.map((node) => {
        const isHovered = hoveredId === node.id;
        const nodeColor = isHovered
          ? "#FF5C00"
          : node.isLab
          ? "#FAFAF7"
          : "#B8FF00";

        return (
          <group key={node.id} position={node.position}>
            <mesh
              scale={isHovered ? 1.24 : 1}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHoverNode(node);
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                onHoverNode(null);
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node.id);
              }}
            >
              <boxGeometry args={[0.38, 0.38, 0.38]} />
              <meshStandardMaterial color={nodeColor} roughness={0.3} />
            </mesh>
            <mesh scale={isHovered ? 1.28 : 1.04}>
              <boxGeometry args={[0.38, 0.38, 0.38]} />
              <meshBasicMaterial color="#0A0A0A" wireframe />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function Hero3DCanvas({
  pointerOffset,
  hoveredId,
  onHoverNode,
  onSelectNode,
}: TopologyCanvasProps) {
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, -0.1, 5.4], fov: 44 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="h-full w-full"
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 6, 5]} intensity={1.25} />
        <directionalLight position={[-4, -3, 2]} intensity={0.45} color="#B8FF00" />
        <TopologyScene
          pointerOffset={pointerOffset}
          hoveredId={hoveredId}
          onHoverNode={onHoverNode}
          onSelectNode={onSelectNode}
          labelRefs={labelRefs}
        />
      </Canvas>

      {/* Pure React/DOM Overlay Layer (zero drei <Html> portals -> React 19 safe) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Projected ROHIT // CORE Badge */}
        <div
          ref={(el) => {
            labelRefs.current["core"] = el;
          }}
          style={{ left: "50%", top: "38%", opacity: 0 }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        >
          <span className="whitespace-nowrap border-[2px] border-[#0A0A0A] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#B8FF00] shadow-[2px_2px_0px_#FF5C00]">
            ROHIT // CORE
          </span>
        </div>

        {/* Projected Interactive Project Node Chips */}
        {TOPOLOGY_NODES.map((node) => {
          const isHovered = hoveredId === node.id;
          return (
            <div
              key={`overlay-${node.id}`}
              ref={(el) => {
                labelRefs.current[node.id] = el;
              }}
              style={{ left: "50%", top: "50%", opacity: 0 }}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
            >
              <button
                type="button"
                onMouseEnter={() => onHoverNode(node)}
                onMouseLeave={() => onHoverNode(null)}
                onClick={() => onSelectNode(node.id)}
                className={`cursor-pointer whitespace-nowrap border-[2px] border-[#0A0A0A] px-2 py-0.5 font-mono text-[10px] font-bold tracking-tight transition-transform ${
                  isHovered
                    ? "scale-105 bg-[#FF5C00] text-[#FAFAF7] shadow-[3px_3px_0px_#0A0A0A]"
                    : node.isLab
                    ? "bg-[#EBF3EB] text-[#14532D] shadow-[2px_2px_0px_#0A0A0A]"
                    : "bg-[#FAFAF7] text-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A]"
                }`}
              >
                {node.label}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
