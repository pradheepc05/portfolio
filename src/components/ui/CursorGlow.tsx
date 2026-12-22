"use client";

import { useEffect, useRef } from "react";
import { gsap, initGsap } from "@/lib/animations";

/**
 * Ambient light that trails the pointer on fine-pointer devices. It sits behind
 * the content and never replaces the native cursor, so usability is untouched.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    initGsap();

    gsap.set(el, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
    let visible = false;

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      if (!visible) {
        visible = true;
        gsap.to(el, { opacity: 1, duration: 0.5, overwrite: "auto" });
      }
    };

    const onLeave = () => {
      visible = false;
      gsap.to(el, { opacity: 0, duration: 0.3, overwrite: "auto" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 hidden h-[460px] w-[460px] rounded-full opacity-0 [background:radial-gradient(circle,rgba(141,185,240,0.1)_0%,rgba(245,182,158,0.04)_42%,transparent_68%)] md:block"
    />
  );
}
