"use client";

import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";
import { gsap, ScrollTrigger, initGsap, MOTION_OK } from "@/lib/animations";

/**
 * Progressive scroll reveal for server-rendered sections.
 *
 * Every `[data-reveal]` element inside `scopeRef` fades and rises into place
 * when it reaches the viewport. Nothing is hidden in CSS: if JavaScript never
 * runs, or the visitor prefers reduced motion, the content is simply visible.
 */
export function useSectionReveal(scopeRef: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      initGsap();
      const root = scopeRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        if (items.length === 0) return;

        ScrollTrigger.batch(items, {
          start: "top 88%",
          onEnter: (batch, triggers) => {
            // Reveal once: stop watching these elements after they appear.
            triggers.forEach((trigger) => trigger.kill());
            gsap.from(batch, {
              y: 26,
              autoAlpha: 0,
              duration: 0.95,
              ease: "power3.out",
              stagger: 0.07,
              overwrite: true,
              clearProps: "transform,visibility,opacity",
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );
}
