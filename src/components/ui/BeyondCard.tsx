"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { PortfolioIcon } from "@/components/ui/icons";
import { BEYOND_ACCENTS, BeyondVisual } from "@/components/ui/BeyondVisual";
import type { BeyondInterest } from "@/types";

interface BeyondCardProps {
  interest: BeyondInterest;
  /** Zero-based position in the section; rendered as a two-digit index. */
  index: number;
  total: number;
}

export function BeyondCard({ interest, index, total }: BeyondCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const palette = BEYOND_ACCENTS[interest.accent];

  const accentStyle = {
    "--accent": palette.hex,
    "--accent-rgb": palette.rgb,
  } as CSSProperties;

  /**
   * Subtle pointer-tracked tilt and glow. Only fine, mouse-like pointers get
   * the effect, and never when reduced motion is requested. CSS variables are
   * updated directly on the node so moving the pointer never re-renders React.
   */
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    card.style.setProperty("--tilt-x", `${((0.5 - py) * 6).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${((px - 0.5) * 8).toFixed(2)}deg`);
    card.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--glow-x", "50%");
    card.style.setProperty("--glow-y", "0%");
  };

  return (
    <article
      ref={cardRef}
      className="beyond-card group flex h-full flex-col"
      style={accentStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <span aria-hidden="true" className="beyond-card__accent" />

      {/* Category-specific technical illustration */}
      <div className="relative z-10 overflow-hidden rounded-t-[1.7rem] border-b border-line">
        <div className="aspect-[16/9] w-full overflow-hidden sm:aspect-[16/10]">
          <BeyondVisual id={interest.id} accent={interest.accent} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060b] via-[#05060b]/15 to-transparent"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-line bg-[#05060b]/60 px-3 py-1.5 font-mono text-[0.625rem] tracking-[0.18em] text-[#E9E8F8] uppercase backdrop-blur-md sm:top-5 sm:left-5">
          <span aria-hidden="true" className="beyond-card__dot h-1.5 w-1.5 rounded-full" />
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
        <header className="flex items-start gap-3.5">
          <span className="beyond-card__icon grid h-10 w-10 shrink-0 place-items-center rounded-xl border">
            <PortfolioIcon name={interest.icon} className="h-[1.15rem] w-[1.15rem]" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.625rem] tracking-[0.2em] text-subtle uppercase">
              Interest Area
            </p>
            <h3 className="mt-1.5 font-display text-[1.2rem] leading-[1.15] font-semibold tracking-[-0.03em] text-ink sm:text-[1.32rem]">
              {interest.title}
            </h3>
          </div>
        </header>

        <ul className="mt-5 grid gap-2.5 border-t border-line pt-5">
          {interest.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-muted"
            >
              <span
                aria-hidden="true"
                className="beyond-card__dot mt-[0.55rem] h-1 w-1 shrink-0 rounded-full"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
