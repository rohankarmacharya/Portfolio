"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

// A fee payment becomes a journal voucher: the payment leaves the student, the debit line fills,
// then the matching credit line, and "Debits = credits" confirms the entry balances before the
// next payment starts. Stands in for every fee in the ERP posting to the books in Tigg.
const STUDENT = { cx: 34, headY: 58, label: "Student", labelY: 98 };
const VOUCHER = { x: 80, y: 32, width: 106, height: 76 };
const TITLE_Y = 46;
const ROWS = [
  { key: "dr", side: "DR", account: "Cash / Bank", y: 62, color: "var(--color-accent)", start: 0.34 },
  { key: "cr", side: "CR", account: "Receivable", y: 78, color: "var(--color-accent-2)", start: 0.5 },
];
const BAR = { x: 152, width: 26, height: 6 };
const FILL_SPAN = 0.12;
const RESET_AT = 0.88;
const BALANCED = { y: 98, from: 0.64 };
const COIN = { y: 70, from: 50, to: VOUCHER.x, start: 0.06, end: 0.3 };
const CYCLE = 4.4;

const SchoolErpVisual = () => {
  const reduce = useReducedMotion();
  const loop = (times: number[]) => ({
    duration: CYCLE,
    times,
    repeat: Infinity,
    ease: "easeInOut" as const,
  });

  return (
    <>
      {/* Student */}
      <circle
        cx={STUDENT.cx}
        cy={STUDENT.headY}
        r="7"
        fill="var(--color-bg)"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
      />
      <path
        d={`M${STUDENT.cx - 13} ${STUDENT.headY + 26} a13 13 0 0 1 26 0`}
        fill="var(--color-bg)"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
      />
      <text
        x={STUDENT.cx}
        y={STUDENT.labelY}
        textAnchor="middle"
        fontSize="7"
        fill="var(--color-fg-muted)"
        fontFamily="var(--font-mono)"
      >
        {STUDENT.label}
      </text>

      <line
        x1={COIN.from}
        y1={COIN.y}
        x2={COIN.to}
        y2={COIN.y}
        stroke="var(--color-border)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      {!reduce && (
        <motion.circle
          cy={COIN.y}
          r="3.5"
          fill="var(--color-accent)"
          animate={{
            cx: [COIN.from, COIN.from, COIN.to, COIN.to],
            opacity: [0, 1, 1, 0],
          }}
          transition={loop([0, COIN.start, COIN.end, COIN.end + 0.02])}
        />
      )}

      {/* Journal voucher */}
      <rect
        x={VOUCHER.x}
        y={VOUCHER.y}
        width={VOUCHER.width}
        height={VOUCHER.height}
        rx="6"
        fill="var(--color-bg)"
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />
      <text
        x={VOUCHER.x + 8}
        y={TITLE_Y}
        fontSize="7.5"
        fontWeight="600"
        fill="var(--color-fg)"
        fontFamily="var(--font-mono)"
      >
        Journal voucher
      </text>
      <line
        x1={VOUCHER.x}
        y1={TITLE_Y + 5}
        x2={VOUCHER.x + VOUCHER.width}
        y2={TITLE_Y + 5}
        stroke="var(--color-border)"
        strokeWidth="1"
      />

      {ROWS.map((row) => (
        <g key={row.key}>
          <text
            x={VOUCHER.x + 8}
            y={row.y + 2.5}
            fontSize="7"
            fontWeight="600"
            fill={row.color}
            fontFamily="var(--font-mono)"
          >
            {row.side}
          </text>
          <text
            x={VOUCHER.x + 22}
            y={row.y + 2.5}
            fontSize="7"
            fill="var(--color-fg-muted)"
            fontFamily="var(--font-mono)"
          >
            {row.account}
          </text>
          <rect
            x={BAR.x}
            y={row.y - BAR.height / 2}
            width={BAR.width}
            height={BAR.height}
            rx="2"
            fill="var(--color-bg-soft)"
            stroke="var(--color-border)"
            strokeWidth="0.8"
          />
          <motion.rect
            x={BAR.x}
            y={row.y - BAR.height / 2}
            height={BAR.height}
            rx="2"
            fill={row.color}
            initial={{ width: reduce ? BAR.width : 0 }}
            animate={reduce ? { width: BAR.width } : { width: [0, 0, BAR.width, BAR.width, 0, 0] }}
            transition={
              reduce
                ? { duration: 0 }
                : loop([0, row.start, row.start + FILL_SPAN, RESET_AT, RESET_AT + 0.05, 1])
            }
          />
        </g>
      ))}

      <motion.g
        initial={{ opacity: reduce ? 1 : 0 }}
        animate={reduce ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0, 0] }}
        transition={
          reduce
            ? { duration: 0 }
            : loop([0, BALANCED.from, BALANCED.from + 0.04, RESET_AT, RESET_AT + 0.05, 1])
        }
      >
        <path
          d={`M${VOUCHER.x + 8} ${BALANCED.y - 2.5} l2.5 2.5 l5 -5`}
          fill="none"
          stroke="var(--color-accent-2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={VOUCHER.x + 20}
          y={BALANCED.y}
          fontSize="7"
          fill="var(--color-fg)"
          fontFamily="var(--font-mono)"
        >
          Debits = credits
        </text>
      </motion.g>
    </>
  );
};

export default SchoolErpVisual;
