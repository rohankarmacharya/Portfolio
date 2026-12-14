"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

// One piece of evidence, many frameworks, inside one tenant: evidence enters the mapping set and
// fans out, so ISO 27001, SOC 2 and HIPAA all count it as covered. Then a request from outside the
// tenant stops at the row-level security boundary. Stands in for the control mapping engine and
// the per-tenant isolation in the V2 rebuild.
const TENANT = { x: 10, y: 20, width: 166, height: 108, label: "Tenant · RLS" };
const FLOW_Y = 74;
const LABEL_Y = 102;
const EVIDENCE = { x: 22, y: 60, width: 22, height: 28, fold: 6, label: "Evidence" };
const HUB = { cx: 84, r: 9, label: "Mapping set" };
const PILL = { x: 118, width: 52, height: 14 };
const FRAMEWORKS = [
  { name: "ISO 27001", y: 44 },
  { name: "SOC 2", y: 74 },
  { name: "HIPAA", y: 104 },
];
const BLOCKED = { from: 198, to: TENANT.x + TENANT.width + 2, y: 34 };
const CYCLE = 4.6;
const STEP = {
  evidence: [0.04, 0.22],
  fanOut: [0.28, 0.44],
  coveredUntil: 0.7,
  blocked: [0.74, 0.84],
} as const;

const evidenceEnd = EVIDENCE.x + EVIDENCE.width;
const hubStart = HUB.cx - HUB.r;
const hubEnd = HUB.cx + HUB.r;

// Keyframes for a pulse that is hidden, moves between two points during [start, end] of the
// cycle, then hides until the next cycle.
const travel = (
  from: { x: number; y: number },
  to: { x: number; y: number },
  start: number,
  end: number,
) => ({
  animate: {
    cx: [from.x, from.x, from.x, to.x, to.x, to.x],
    cy: [from.y, from.y, from.y, to.y, to.y, to.y],
    opacity: [0, 0, 1, 1, 0, 0],
  },
  times: [0, start, start + 0.01, end, end + 0.01, 1],
});

// Keyframes for something that appears during [start, end] of the cycle.
const showBetween = (start: number, end: number) => ({
  animate: { opacity: [0, 0, 1, 1, 0, 0] },
  times: [0, start, start + 0.04, end, end + 0.05, 1],
});

const GrcVisual = () => {
  const reduce = useReducedMotion();
  const loop = (times: number[]) => ({
    duration: CYCLE,
    times,
    repeat: Infinity,
    ease: "easeInOut" as const,
  });

  const pulses = [
    {
      key: "evidence",
      ...travel({ x: evidenceEnd, y: FLOW_Y }, { x: hubStart, y: FLOW_Y }, ...STEP.evidence),
    },
    ...FRAMEWORKS.map((fw) => ({
      key: fw.name,
      ...travel({ x: hubEnd, y: FLOW_Y }, { x: PILL.x, y: fw.y }, ...STEP.fanOut),
    })),
  ];
  const covered = showBetween(STEP.fanOut[1], STEP.coveredUntil);
  const blocked = travel({ x: BLOCKED.from, y: BLOCKED.y }, { x: BLOCKED.to, y: BLOCKED.y }, ...STEP.blocked);
  const denied = showBetween(STEP.blocked[1], STEP.blocked[1] + 0.1);

  return (
    <>
      {/* Tenant boundary */}
      <rect
        x={TENANT.x}
        y={TENANT.y}
        width={TENANT.width}
        height={TENANT.height}
        rx="10"
        fill="none"
        stroke="var(--color-border)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <text
        x={TENANT.x + 8}
        y={TENANT.y + 10}
        fontSize="6.5"
        fill="var(--color-fg-muted)"
        fontFamily="var(--font-mono)"
      >
        {TENANT.label}
      </text>

      {/* Links */}
      <line
        x1={evidenceEnd}
        y1={FLOW_Y}
        x2={hubStart}
        y2={FLOW_Y}
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      {FRAMEWORKS.map((fw) => (
        <line
          key={fw.name}
          x1={hubEnd}
          y1={FLOW_Y}
          x2={PILL.x}
          y2={fw.y}
          stroke="var(--color-border)"
          strokeWidth="1.2"
        />
      ))}

      {!reduce &&
        pulses.map((p) => (
          <motion.circle
            key={p.key}
            r="2.5"
            fill="var(--color-accent)"
            animate={p.animate}
            transition={loop(p.times)}
          />
        ))}

      {/* Evidence document */}
      <path
        d={`M${EVIDENCE.x} ${EVIDENCE.y} h${EVIDENCE.width - EVIDENCE.fold} l${EVIDENCE.fold} ${EVIDENCE.fold} v${EVIDENCE.height - EVIDENCE.fold} h${-EVIDENCE.width} Z`}
        fill="var(--color-bg)"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={EVIDENCE.x + 5}
          y1={EVIDENCE.y + 12 + i * 5}
          x2={EVIDENCE.x + EVIDENCE.width - 5}
          y2={EVIDENCE.y + 12 + i * 5}
          stroke="var(--color-fg-muted)"
          strokeWidth="1"
          opacity="0.6"
        />
      ))}

      {/* Mapping set hub */}
      {!reduce && (
        <motion.circle
          cx={HUB.cx}
          cy={FLOW_Y}
          fill="none"
          stroke="var(--color-accent-2)"
          strokeWidth="1.2"
          animate={{ r: [HUB.r, HUB.r, HUB.r + 7, HUB.r + 7], opacity: [0, 0.7, 0, 0] }}
          transition={loop([0, STEP.evidence[1], STEP.fanOut[0] + 0.06, 1])}
        />
      )}
      <circle
        cx={HUB.cx}
        cy={FLOW_Y}
        r={HUB.r}
        fill="var(--color-bg)"
        stroke="var(--color-accent-2)"
        strokeWidth="1.8"
      />
      <circle cx={HUB.cx} cy={FLOW_Y} r="2.5" fill="var(--color-accent-2)" />

      {[
        { x: EVIDENCE.x + EVIDENCE.width / 2, label: EVIDENCE.label },
        { x: HUB.cx, label: HUB.label },
      ].map((l) => (
        <text
          key={l.label}
          x={l.x}
          y={LABEL_Y}
          textAnchor="middle"
          fontSize="7"
          fill="var(--color-fg-muted)"
          fontFamily="var(--font-mono)"
        >
          {l.label}
        </text>
      ))}

      {/* Frameworks: light up as covered by the same evidence */}
      {FRAMEWORKS.map((fw) => {
        const top = fw.y - PILL.height / 2;
        return (
          <g key={fw.name}>
            <rect
              x={PILL.x}
              y={top}
              width={PILL.width}
              height={PILL.height}
              rx="7"
              fill="var(--color-bg)"
              stroke="var(--color-border)"
              strokeWidth="1.2"
            />
            <motion.g
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={reduce ? { opacity: 1 } : covered.animate}
              transition={reduce ? { duration: 0 } : loop(covered.times)}
            >
              <rect
                x={PILL.x}
                y={top}
                width={PILL.width}
                height={PILL.height}
                rx="7"
                fill="var(--color-accent-soft)"
                stroke="var(--color-accent-2)"
                strokeWidth="1.2"
              />
              <path
                d={`M${PILL.x + PILL.width - 11} ${fw.y} l2 2 l4 -4`}
                fill="none"
                stroke="var(--color-accent-2)"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
            <text
              x={PILL.x + 6}
              y={fw.y + 2.3}
              fontSize="6.5"
              fill="var(--color-fg)"
              fontFamily="var(--font-mono)"
            >
              {fw.name}
            </text>
          </g>
        );
      })}

      {/* Request from another tenant stops at the boundary */}
      {!reduce && (
        <>
          <motion.circle
            r="2.5"
            fill="var(--color-fg-muted)"
            animate={blocked.animate}
            transition={loop(blocked.times)}
          />
          <motion.path
            d={`M${BLOCKED.to - 3} ${BLOCKED.y - 3} l6 6 M${BLOCKED.to + 3} ${BLOCKED.y - 3} l-6 6`}
            stroke="var(--color-fg-muted)"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={denied.animate}
            transition={loop(denied.times)}
          />
        </>
      )}
    </>
  );
};

export default GrcVisual;
