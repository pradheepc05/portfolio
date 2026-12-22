"use client";

import { useRef } from "react";
import { CalendarRange, MapPin, School } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useSectionReveal } from "@/hooks/useSectionReveal";

/**
 * Share of the programme's calendar span that has elapsed. Purely derived from
 * the stated period (start year → end year) and today's date; it never drives
 * any text claim.
 */
function elapsedShare(startYear: number, endYear: number, now: Date): number {
  const years = endYear - startYear;
  if (years <= 0) return 1;
  const current = now.getFullYear() + now.getMonth() / 12;
  return Math.min(1, Math.max(0, (current - startYear) / years));
}

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { degreeFull, institution, location, period, startYear, endYear, focus } =
    portfolio.education;
  const share = elapsedShare(startYear, endYear, new Date());
  const percent = Math.round(share * 100);

  return (
    <section
      id="education"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="education-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <header className="max-w-3xl">
          <div className="flex items-center gap-4" data-reveal>
            <span className="font-mono text-xs tracking-[0.2em] text-primary">06</span>
            <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
            <h2
              id="education-title"
              className="font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase"
            >
              Education
            </h2>
          </div>
        </header>

        <article
          data-reveal
          className="glass relative mt-8 overflow-hidden rounded-[1.9rem] p-7 sm:p-10 lg:mt-10 lg:p-14"
        >
          {/* Decorative light + orbit arcs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 -right-28 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(141,185,240,0.18),transparent_65%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 hidden h-[22rem] w-[22rem] rounded-full border border-line md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 hidden h-[15rem] w-[15rem] rounded-full border border-line-strong md:block"
          />

          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-peach/30 bg-peach/[0.08] px-3.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.16em] text-peach uppercase">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-peach" />
                  Degree
                </span>
              </div>

              <h3 className="mt-6 text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-ink">
                {degreeFull}
              </h3>

              <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-lg text-ink-soft">
                <span className="inline-flex items-center gap-2 font-medium">
                  <School aria-hidden="true" className="h-4 w-4 text-primary" strokeWidth={1.7} />
                  {institution}
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-primary" />
                  {location}
                </span>
              </p>

              <div className="mt-9 border-t border-line pt-6">
                <h4 className="font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                  Academic Focus
                </h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {focus.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line-strong bg-tint px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-[var(--inset-bg)] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                  <CalendarRange aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                  Duration
                </span>
                <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-ink-soft tabular-nums">
                  {period}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[var(--track-bg)]"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-lavender to-peach shadow-[0_0_16px_rgba(141,185,240,0.45)]"
                  style={{ width: `${Math.max(percent, 3)}%` }}
                />
              </div>

              <div
                aria-hidden="true"
                className="mt-3 flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.14em] text-subtle tabular-nums"
              >
                <span>{startYear}</span>
                <span>{endYear}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
