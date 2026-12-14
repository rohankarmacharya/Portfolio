"use client";

import { motion, useReducedMotion } from "motion/react";
import React from "react";

// School ERP -> Go SDK -> Tigg API: a fee payment leaves the ERP unsigned, the SDK stamps it with a
// nonce, a timestamp and an HMAC-SHA256 signature, the signed request reaches Tigg as a journal
// voucher, and the response travels back. Pulses run under the boxes, so the SDK reads as the only
// way through.
const BOX = { y: 56, width: 40, height: 26 };
const ERP = { x: 14, title: "ERP", caption: "Fee payment" };
const SDK = { x: 80, title: "Go SDK", caption: "HMAC-SHA256" };
const TIGG = { x: 146, title: "Tigg", caption: "Journal voucher" };
const BOXES = [ERP, SDK, TIGG];
const REQUEST_Y = 64;
const RESPONSE_Y = 74;
const CAPTION_Y = 98;
const TAG = { y: 34, width: 22, height: 11, gap: 2 };
const TAGS = ["nonce", "time", "sig"];
const CYCLE = 4.2;
const SIGNED_UNTIL = 0.66;

const erpEnd = ERP.x + BOX.width;
const sdkCenter = SDK.x + BOX.width / 2;
const tagRowStart = sdkCenter - (TAGS.length * TAG.width + (TAGS.length - 1) * TAG.gap) / 2;

// Keyframes for a pulse that is hidden, then moves from `from` to `to` between fractions `start`
// and `end` of the cycle, then hides again until the next cycle.
const travel = (from: number, to: number, start: number, end: number) => ({
  animate: { cx: [from, from, from, to, to, to], opacity: [0, 0, 1, 1, 0, 0] },
  times: [0, start, start + 0.01, end, end + 0.01, 1],
});

const PULSES = [
  {
    key: "raw",
    y: REQUEST_Y,
    color: "var(--color-fg-muted)",
    isSigned: false,
    ...travel(erpEnd, sdkCenter, 0.04, 0.3),
  },
  {
    key: "signed",
    y: REQUEST_Y,
    color: "var(--color-accent-2)",
    isSigned: true,
    ...travel(sdkCenter, TIGG.x, 0.44, 0.64),
  },
  {
    key: "response",
    y: RESPONSE_Y,
    color: "var(--color-accent)",
    isSigned: false,
    ...travel(TIGG.x, erpEnd, 0.72, 0.96),
  },
];

const TiggVisual = () => {
  const reduce = useReducedMotion();

  return (
    <>
      {[REQUEST_Y, RESPONSE_Y].map((y) => (
        <line key={y} x1={erpEnd} y1={y} x2={TIGG.x} y2={y} stroke="var(--color-border)" strokeWidth="1.5" />
      ))}

      {!reduce &&
        PULSES.map((p) => (
          <motion.circle
            key={p.key}
            cy={p.y}
            r={p.isSigned ? 3 : 2.5}
            fill={p.color}
            stroke={p.isSigned ? "var(--color-accent-2)" : "none"}
            strokeOpacity="0.4"
            strokeWidth={p.isSigned ? 3 : 0}
            animate={p.animate}
            transition={{ duration: CYCLE, times: p.times, repeat: Infinity, ease: "linear" }}
          />
        ))}

      {/* Signing fields: light up one by one while the request is inside the SDK */}
      {TAGS.map((tag, i) => {
        const x = tagRowStart + i * (TAG.width + TAG.gap);
        const litAt = 0.3 + i * 0.04;
        return (
          <g key={tag}>
            <rect
              x={x}
              y={TAG.y}
              width={TAG.width}
              height={TAG.height}
              rx="3"
              fill="var(--color-bg)"
              stroke="var(--color-border)"
              strokeWidth="1"
            />
            <motion.rect
              x={x}
              y={TAG.y}
              width={TAG.width}
              height={TAG.height}
              rx="3"
              fill="var(--color-accent-soft)"
              stroke="var(--color-accent-2)"
              strokeWidth="1"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={reduce ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0, 0] }}
              transition={{
                duration: CYCLE,
                times: [0, litAt, litAt + 0.03, SIGNED_UNTIL, SIGNED_UNTIL + 0.05, 1],
                repeat: reduce ? 0 : Infinity,
                ease: "easeInOut",
              }}
            />
            <text
              x={x + TAG.width / 2}
              y={TAG.y + 7.5}
              textAnchor="middle"
              fontSize="6"
              fill="var(--color-fg)"
              fontFamily="var(--font-mono)"
            >
              {tag}
            </text>
          </g>
        );
      })}
      <line
        x1={sdkCenter}
        y1={TAG.y + TAG.height}
        x2={sdkCenter}
        y2={BOX.y}
        stroke="var(--color-border)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />

      {BOXES.map((box) => (
        <g key={box.title}>
          <rect
            x={box.x}
            y={BOX.y}
            width={BOX.width}
            height={BOX.height}
            rx="5"
            fill="var(--color-bg)"
            stroke={box === SDK ? "var(--color-accent-2)" : "var(--color-accent)"}
            strokeWidth="1.5"
          />
          <text
            x={box.x + BOX.width / 2}
            y={BOX.y + BOX.height / 2 + 3}
            textAnchor="middle"
            fontSize="8"
            fontWeight="600"
            fill="var(--color-fg)"
            fontFamily="var(--font-mono)"
          >
            {box.title}
          </text>
          <text
            x={box.x + BOX.width / 2}
            y={CAPTION_Y}
            textAnchor="middle"
            fontSize="7"
            fill="var(--color-fg-muted)"
            fontFamily="var(--font-mono)"
          >
            {box.caption}
          </text>
        </g>
      ))}

      {/* Tigg accepts the signed request */}
      {!reduce && (
        <motion.rect
          x={TIGG.x - 3}
          y={BOX.y - 3}
          width={BOX.width + 6}
          height={BOX.height + 6}
          rx="7"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.2"
          animate={{ opacity: [0, 0, 0.8, 0, 0] }}
          transition={{ duration: CYCLE, times: [0, 0.63, 0.66, 0.76, 1], repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </>
  );
};

export default TiggVisual;
