"use client";

import { useRef } from "react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { BeyondCard } from "@/components/ui/BeyondCard";
import { useSectionReveal } from "@/hooks/useSectionReveal";

export function Beyond() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { heading, eyebrow, intro, note, items } = portfolio.beyond;

  const words = heading.trim().split(/\s+/);
  const accentWord = words.pop() ?? heading;
  const headingLead = words.join(" ");

  return (
    <section
      id="beyond"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="beyond-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <SectionTitle
          index="05"
          plain={eyebrow}
          id="beyond-title"
          title={
            headingLead ? (
              <>
                {headingLead} <Accent tone="gradient">{accentWord}</Accent>
              </>
            ) : (
              heading
            )
          }
        >
          {intro}
        </SectionTitle>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3" data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-tint px-3.5 py-1.5 text-xs font-medium text-ink-soft">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-peach shadow-[0_0_10px_rgba(245,182,158,0.65)]"
            />
            {note}
          </span>
          <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
            {String(items.length).padStart(2, "0")} interest areas
          </span>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 xl:gap-7">
          {items.map((item, index) => (
            <div key={item.id} data-reveal className="h-full">
              <BeyondCard interest={item} index={index} total={items.length} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
