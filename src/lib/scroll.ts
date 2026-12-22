import type Lenis from "lenis";

/**
 * Single place that owns the Lenis instance so plain components (preloader,
 * mobile menu, back-to-top) can lock scrolling or request a scroll without
 * threading refs through the tree.
 */
let activeLenis: Lenis | null = null;
const locks = new Set<string>();

function applyScrollLock(): void {
  if (typeof document === "undefined") return;
  const locked = locks.size > 0;
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (!activeLenis) return;
  if (locked) activeLenis.stop();
  else activeLenis.start();
}

/** Called by the SmoothScroll provider whenever the Lenis instance changes. */
export function registerLenis(lenis: Lenis | null): void {
  activeLenis = lenis;
  applyScrollLock();
}

/**
 * Named scroll locks. Multiple features (preloader, mobile menu) can hold a
 * lock at once; scrolling resumes only when every lock has been released.
 */
export function setScrollLock(source: string, locked: boolean): void {
  if (locked) locks.add(source);
  else locks.delete(source);
  applyScrollLock();
}

/** Smoothly scrolls back to the top of the page (instant under reduced motion). */
export function scrollToTop(): void {
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 1.15 });
    return;
  }
  window.scrollTo({ top: 0 });
}
