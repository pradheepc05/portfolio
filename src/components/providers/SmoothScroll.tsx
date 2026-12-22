"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger, initGsap } from "@/lib/animations";
import { registerLenis } from "@/lib/scroll";

/**
 * Drives the Lenis instance from GSAP's ticker (the single frame loop).
 *
 * This lives in a child of <ReactLenis> on purpose: `useLenis()` subscribes
 * to the provider's context, so the effect re-runs the moment the instance
 * exists. Reading `ref.current.lenis` from the parent's mount effect does not
 * work — ReactLenis creates the instance in its own effect, after the
 * parent's passive effects have already run, so the ref is still empty.
 */
function LenisDriver() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    initGsap();

    const onTick = (time: number) => {
      // GSAP ticker time is in seconds; Lenis.raf() expects milliseconds.
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);
    registerLenis(lenis);

    // Web fonts and images can shift section boundaries after mount.
    const refresh = () => ScrollTrigger.refresh();
    const ready = document.fonts?.ready;
    if (ready) void ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      registerLenis(null);
    };
  }, [lenis]);

  return null;
}

/**
 * Lenis smooth scrolling with GSAP as the single frame driver.
 *
 * - `autoRaf: false`: Lenis never runs its own requestAnimationFrame loop;
 *   <LenisDriver /> advances it from `gsap.ticker`.
 * - `gsap.ticker.lagSmoothing(0)` keeps Lenis and ScrollTrigger on the same clock.
 * - `anchors: true` lets hash links (#about, #projects, …) glide, honouring
 *   `scroll-padding-top` on <html> for the fixed navbar.
 * - `respectReducedMotion` is left at its default (true): when the visitor
 *   prefers reduced motion Lenis stops smoothing and programmatic scrolls jump.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        smoothWheel: true,
        autoResize: true,
        anchors: true,
        respectReducedMotion: true,
      }}
    >
      {children}
      <LenisDriver />
    </ReactLenis>
  );
}
