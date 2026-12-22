"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, initGsap, useGSAP } from "@/lib/animations";
import { PRELOADER_DONE_EVENT } from "@/lib/events";
import { setScrollLock } from "@/lib/scroll";

/**
 * First-visit intro overlay. It unmounts itself from the DOM when finished, so
 * it never lingers in the tab order or the accessibility tree.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  if (done) return null;
  return <PreloaderOverlay onDone={() => setDone(true)} />;
}

function PreloaderOverlay({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  // Hold the page still while the overlay covers it. If JS is disabled this
  // effect never runs and the noscript style below hides the overlay.
  useEffect(() => {
    setScrollLock("preloader", true);
    return () => setScrollLock("preloader", false);
  }, []);

  useGSAP(
    () => {
      initGsap();
      const root = rootRef.current;
      if (!root) return;

      let cleaned = false;
      let pageLoaded = document.readyState === "complete";
      let fallback: gsap.core.Tween | null = null;

      const finish = () => {
        if (cleaned) return;
        document.documentElement.dataset.preloader = "done";
        window.dispatchEvent(new CustomEvent(PRELOADER_DONE_EVENT));
        onDone();
      };

      // Reduced motion: skip the show entirely; content is already rendered.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      const counter = { value: 0 };
      const render = () => {
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
        }
        if (barRef.current) {
          gsap.set(barRef.current, { scaleX: counter.value / 100 });
        }
      };
      render();

      const exitTl = gsap.timeline({ onComplete: finish });

      const exit = () => {
        if (cleaned || exitTl.isActive()) return;
        exitTl
          .to(
            root.querySelectorAll("[data-preloader-item]"),
            { y: -16, autoAlpha: 0, duration: 0.4, ease: "power2.in", stagger: 0.035 },
            0,
          )
          .to(root, { yPercent: -101, duration: 0.78, ease: "expo.inOut" }, 0.16);
      };

      const onLoad = () => {
        pageLoaded = true;
        if (counterTl.progress() === 1) {
          fallback?.kill();
          exit();
        }
      };
      window.addEventListener("load", onLoad);

      // Counter never exceeds ~1.05s, so the overlay can't become a bottleneck.
      const counterTl = gsap.timeline({
        onUpdate: render,
        onComplete: () => {
          render();
          if (pageLoaded) {
            exit();
          } else {
            // Wait briefly for the window load event, but never indefinitely.
            fallback = gsap.delayedCall(1.4, exit);
          }
        },
      });
      counterTl.to(counter, { value: 100, duration: 1.05, ease: "power2.inOut" });

      return () => {
        cleaned = true;
        window.removeEventListener("load", onLoad);
        fallback?.kill();
        exitTl.kill();
      };
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex min-h-svh flex-col overflow-hidden bg-void text-ink"
    >
      {/* Ambient light */}
      <div className="pointer-events-none absolute inset-0 bg-[image:var(--preloader-ambient)]" />

      <div className="relative flex items-center justify-between px-6 py-6 md:px-11">
        <span data-preloader-item className="font-mono text-[0.6875rem] tracking-[0.24em] text-subtle uppercase">
          Pradheep C · Portfolio
        </span>
        <span data-preloader-item className="hidden font-mono text-[0.6875rem] tracking-[0.24em] text-subtle uppercase sm:inline">
          Software Engineer · AI Builder
        </span>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center px-6">
        <div
          data-preloader-item
          className="grid h-18 w-18 place-items-center rounded-[1.4rem] border border-line-strong bg-tint shadow-[0_0_80px_-20px_rgba(141,185,240,0.55)]"
        >
          <span className="text-gradient font-display text-2xl font-semibold tracking-[-0.04em]">PC</span>
        </div>

        <p
          data-preloader-item
          className="mt-7 font-mono text-[0.6875rem] tracking-[0.3em] text-muted uppercase"
        >
          Preparing the experience
        </p>

        <div data-preloader-item className="mt-7 flex items-center gap-5">
          <span
            ref={countRef}
            className="font-display text-5xl font-medium tracking-[-0.04em] text-ink tabular-nums md:text-6xl"
          >
            000
          </span>
          <span aria-hidden="true" className="block h-px w-36 overflow-hidden bg-line-strong md:w-56">
            <span
              ref={barRef}
              className="block h-full w-full origin-left scale-x-0 bg-[image:var(--brand-gradient)]"
            />
          </span>
        </div>
      </div>

      <div className="relative flex items-center justify-between px-6 py-6 font-mono text-[0.6875rem] tracking-[0.18em] text-subtle uppercase md:px-11">
        <span data-preloader-item>Software Engineer · AI Builder</span>
        <span data-preloader-item>Tamil Nadu, India</span>
      </div>

      <noscript>
        <style>{`[data-preloader]{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
