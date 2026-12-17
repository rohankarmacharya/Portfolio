"use client";

import { useInView } from "motion/react";
import type { RefObject } from "react";

// Counts an element as on screen a little before it scrolls in, so its animation is already
// running when it appears.
const ON_SCREEN_MARGIN = "200px 0px";

/**
 * Whether the element is on (or near) the screen. Endless animations that run in JavaScript use
 * it to stop while out of view: left running, they made scrolling stutter on older phones.
 */
export default function useIsOnScreen(ref: RefObject<Element | null>) {
  return useInView(ref, { margin: ON_SCREEN_MARGIN });
}
