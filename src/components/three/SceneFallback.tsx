interface SceneFallbackProps {
  /** True while the WebGL scene chunk is still loading. */
  loading?: boolean;
}

/**
 * Zero-JS, zero-WebGL fallback with the same visual language as the 3D hero:
 * a faceted crystal inside orbital rings and a star field. Shown while the
 * scene chunk loads and permanently when WebGL is unavailable.
 */
export function SceneFallback({ loading = false }: SceneFallbackProps) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
      data-testid="scene-fallback"
      data-loading={loading ? "true" : "false"}
    >
      {/* Light pools */}
      <div className="absolute top-[4%] right-[-28%] h-[78vmin] w-[78vmin] rounded-full bg-[image:var(--fallback-orb-a)] blur-2xl md:right-[0%]" />
      <div className="absolute bottom-[4%] left-[-20%] h-[52vmin] w-[52vmin] rounded-full bg-[image:var(--fallback-orb-b)] blur-3xl" />

      {/* Star field */}
      <div className="absolute inset-0 opacity-70 [background-image:var(--star-field)] [background-size:100%_100%]" />

      {/* Orbital assembly — positioned lower to echo the WebGL layout */}
      <div className="absolute top-[27%] left-1/2 h-[min(76vw,540px)] w-[min(76vw,540px)] -translate-x-1/2 -translate-y-1/2 md:top-1/2 md:right-[3%] md:left-auto md:h-[min(56vw,660px)] md:w-[min(56vw,660px)] md:translate-x-0 md:-translate-y-1/2">
        <div className="absolute inset-0 animate-orbit-slow rounded-full border border-line-strong" />
        <div className="absolute inset-[13%] animate-orbit-reverse rounded-full border border-primary/28 border-t-peach/70 border-l-primary/65" />
        <div className="absolute inset-[27%] animate-orbit-slower rounded-full border border-dashed border-lavender/35" />

        {/* Orbiting satellites */}
        <div className="absolute inset-[13%] animate-orbit-reverse">
          <span className="absolute top-1/2 -right-1 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-peach shadow-[0_0_16px_3px_rgba(245,182,158,0.6)]" />
        </div>
        <div className="absolute inset-0 animate-orbit-slow">
          <span className="absolute top-[-3px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-lavender shadow-[0_0_14px_3px_rgba(233,232,248,0.65)]" />
        </div>

        {/* Faceted gem */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-[44%] w-[44%] animate-float-soft">
            <div className="h-full w-full rotate-12 rounded-[24%] bg-[conic-gradient(from_210deg_at_45%_40%,#0a0e1a,#8DB9F0_18%,#101627_36%,#E9E8F8_55%,#0a0e1a_72%,#F5B69E_88%,#05060b)] shadow-[0_0_80px_-14px_rgba(141,185,240,0.48),inset_0_0_44px_rgba(5,6,11,0.7)]" />
          </div>
        </div>

        {/* Soft halo */}
        <div className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(141,185,240,0.18)_0%,transparent_68%)] blur-xl" />
      </div>

      {loading ? (
        <span className="sr-only" role="status">
          Loading interactive 3D scene
        </span>
      ) : null}
    </div>
  );
}
