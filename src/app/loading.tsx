/**
 * Route-level loading state (shown during client-side navigation / streaming).
 * The home page is statically prerendered, so this is only a brief placeholder.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid min-h-svh place-items-center bg-void px-6"
    >
      <div className="flex flex-col items-center gap-6">
        <span className="grid h-16 w-16 animate-pulse place-items-center rounded-[1.3rem] border border-line-strong bg-tint">
          <span className="text-gradient font-display text-xl font-semibold tracking-[-0.04em]">
            PC
          </span>
        </span>
        <span className="font-mono text-[0.6875rem] tracking-[0.28em] text-muted uppercase">
          Loading portfolio
        </span>
        <span className="sr-only">Loading the portfolio of Pradheep C.</span>
      </div>
    </div>
  );
}
