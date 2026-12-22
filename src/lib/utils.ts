/**
 * Tiny class-name joiner. Keeps the bundle free of an extra dependency.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Shared motion language. Keeping easing and duration in one place makes the
 * whole site feel authored by one hand.
 */
export const MOTION = {
  easeOut: "power3.out",
  easeExpo: "expo.out",
  easeInOut: "power4.inOut",
  revealDuration: 1.05,
  stagger: 0.08,
} as const;
