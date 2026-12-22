"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export { gsap, ScrollTrigger, useGSAP };

let registered = false;

/**
 * Registers GSAP plugins once, in the browser only. Safe to call from every
 * `useGSAP` callback; no-ops on the server (GSAP never runs during SSR).
 */
export function initGsap(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  registered = true;
}

/** Media query used by scroll reveals and entrance timelines. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
