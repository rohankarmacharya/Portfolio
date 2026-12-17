"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { architectureNodes, architectureEdges } from "@/content/portfolio-data";
import useIsOnScreen from "@/hooks/use-is-on-screen";
import { drawPath, fadeUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/classnames";
import type { ArchitectureNodeId } from "@/types/content";

const NODE_RADIUS = 26;

type LabelSide = "below" | "right";

type DiagramLayout = {
  viewBox: string;
  nodes: Record<ArchitectureNodeId, { x: number; y: number; label: LabelSide }>;
  fontSize: { inner: number; label: number; sub: number };
  /** Distance from the node center to the label and sub-label baselines. */
  below: { label: number; sub: number };
  /** Needed only when a node puts its label to the right. */
  right?: { gap: number; label: number; sub: number };
};

// `wide` is the left-to-right flow for tablets and desktops. `tall` runs top to bottom for
// phones, where the wide one would shrink its labels to a few pixels.
const LAYOUTS = {
  wide: {
    viewBox: "0 0 760 260",
    nodes: {
      client: { x: 60, y: 150, label: "below" },
      gateway: { x: 220, y: 150, label: "below" },
      auth: { x: 380, y: 150, label: "below" },
      service: { x: 540, y: 150, label: "below" },
      cache: { x: 680, y: 80, label: "below" },
      db: { x: 680, y: 220, label: "below" },
    },
    fontSize: { inner: 9, label: 10, sub: 8 },
    below: { label: 46, sub: 60 },
  },
  tall: {
    // Starts at y 10, just above the first node's circle, so no empty band sits under the intro.
    viewBox: "0 10 320 500",
    nodes: {
      client: { x: 70, y: 40, label: "right" },
      gateway: { x: 70, y: 135, label: "right" },
      auth: { x: 70, y: 230, label: "right" },
      service: { x: 70, y: 325, label: "right" },
      cache: { x: 70, y: 430, label: "below" },
      db: { x: 230, y: 430, label: "below" },
    },
    fontSize: { inner: 9, label: 15, sub: 12 },
    below: { label: 50, sub: 67 },
    right: { gap: 14, label: -2, sub: 16 },
  },
} as const satisfies Record<string, DiagramLayout>;

export type ArchitectureDiagramProps = {
  variant: keyof typeof LAYOUTS;
  className?: string;
};

export default function ArchitectureDiagram({ variant, className }: ArchitectureDiagramProps) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const isOnScreen = useIsOnScreen(ref);
  const layout: DiagramLayout = LAYOUTS[variant];

  return (
    <svg ref={ref} viewBox={layout.viewBox} className={cn("h-auto w-full overflow-visible", className)}>
      {architectureEdges.map(([from, to]) => {
        const a = layout.nodes[from];
        const b = layout.nodes[to];
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--color-border)"
            strokeWidth="2"
            variants={drawPath}
          />
        );
      })}

      {/* Packets are unmounted off screen, so their endless loops stop. */}
      {!reduce &&
        isOnScreen &&
        architectureEdges.map(([from, to], i) => {
          const a = layout.nodes[from];
          const b = layout.nodes[to];
          return (
            <motion.circle
              key={`packet-${from}-${to}`}
              r="4"
              fill="var(--color-accent-2)"
              animate={{ cx: [a.x, b.x], cy: [a.y, b.y] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatDelay: 1.2,
                delay: i * 0.35,
                ease: "easeInOut",
              }}
            />
          );
        })}

      {architectureNodes.map((node) => {
        const pos = layout.nodes[node.id];
        const right = pos.label === "right" ? layout.right : undefined;
        const textX = right ? pos.x + NODE_RADIUS + right.gap : pos.x;
        const anchor = right ? "start" : "middle";
        const labelY = pos.y + (right ? right.label : layout.below.label);
        const subY = pos.y + (right ? right.sub : layout.below.sub);
        return (
          <motion.g key={node.id} variants={fadeUp}>
            <circle
              cx={pos.x}
              cy={pos.y}
              r={NODE_RADIUS}
              className="fill-surface"
              stroke="var(--color-accent)"
              strokeWidth="1.8"
            />
            <text
              x={pos.x}
              y={pos.y + 4}
              textAnchor="middle"
              fontSize={layout.fontSize.inner}
              fontWeight="600"
              fill="var(--color-fg)"
              fontFamily="var(--font-mono)"
            >
              {node.label.split(" ")[0]}
            </text>
            <text
              x={textX}
              y={labelY}
              textAnchor={anchor}
              fontSize={layout.fontSize.label}
              fill="var(--color-fg)"
              fontWeight="600"
            >
              {node.label}
            </text>
            <text
              x={textX}
              y={subY}
              textAnchor={anchor}
              fontSize={layout.fontSize.sub}
              fill="var(--color-fg-muted)"
              fontFamily="var(--font-mono)"
            >
              {node.sub}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
