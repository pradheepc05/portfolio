"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { PortfolioIcon } from "@/components/ui/icons";
import { useSectionReveal } from "@/hooks/useSectionReveal";

/** Accent glow tint per capability card, in source order. */
const CARD_GLOW = [
  "rgba(141,185,240,0.18)",
  "rgba(245,182,158,0.15)",
  "rgba(233,232,248,0.18)",
  "rgba(141,185,240,0.14)",
];

export function Build() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { heading, capabilities } = portfolio.build;

  return (
    <section
      id="build"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="build-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <SectionTitle
          index="02"
          plain={heading}
          id="build-title"
          className="max-w-4xl"
          title={
            <>
              Bridging the gap between <Accent>intelligent models</Accent> and practical
              software.
            </>
          }
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {capabilities.map((capability, index) => (
            <article
              key={capability.id}
              data-reveal
              style={{
                ["--card-glow" as string]: CARD_GLOW[index % CARD_GLOW.length],
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-line bg-[image:var(--panel-grad)] p-7 transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-hover hover:shadow-[0_34px_90px_-48px_rgba(141,185,240,0.42)] sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-24 h-64 w-64 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: "radial-gradient(circle, var(--card-glow), transparent 68%)",
                }}
              />

              <header className="relative flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-tint text-primary transition-colors duration-500 group-hover:border-primary/40 group-hover:text-ink">
                  <PortfolioIcon name={capability.icon} className="h-[1.3rem] w-[1.3rem]" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.6875rem] tracking-[0.18em] text-subtle tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </header>

              <h3 className="relative mt-6 font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.03em] text-ink sm:text-[1.5rem]">
                {capability.title}
              </h3>

              <ul className="relative mt-6 grid flex-1 content-start gap-3 border-t border-line pt-6 sm:grid-cols-2">
                {capability.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-ink-soft">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                      strokeWidth={2.2}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
