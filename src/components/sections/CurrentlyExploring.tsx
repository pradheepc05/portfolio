"use client";

import { useRef } from "react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { PortfolioIcon } from "@/components/ui/icons";
import { useSectionReveal } from "@/hooks/useSectionReveal";

export function CurrentlyExploring() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { heading, subheading, items } = portfolio.exploring;
  const [subheadingLead, ...subheadingRest] = subheading.split(" & ");
  const subheadingTail = subheadingRest.join(" & ");

  return (
    <section
      id="exploring"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="exploring-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionTitle
                index="08"
                plain={heading}
                id="exploring-title"
                title={
                  subheadingTail ? (
                    <>
                      <Accent>{subheadingLead}</Accent> &amp; {subheadingTail}
                    </>
                  ) : (
                    subheading
                  )
                }
              />

              <div data-reveal className="mt-9 hidden items-center gap-3 lg:flex">
                <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                  {String(items.length).padStart(2, "0")} focus areas
                </span>
                <span aria-hidden="true" className="h-px w-16 bg-line-strong" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {items.map((item, index) => (
                <li
                  key={item.title}
                  data-reveal
                  className={
                    items.length % 2 === 1 && index === items.length - 1
                      ? "border-b border-line sm:col-span-2"
                      : "border-b border-line"
                  }
                >
                  <div className="group flex items-center gap-4 py-4.5 transition-colors duration-300 sm:py-5">
                    <span
                      aria-hidden="true"
                      className="w-6 shrink-0 font-mono text-[0.6875rem] tracking-[0.14em] text-subtle tabular-nums transition-colors duration-300 group-hover:text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-tint text-primary transition-[color,border-color,background-color] duration-300 group-hover:border-primary/40 group-hover:bg-primary/[0.08] group-hover:text-ink">
                      <PortfolioIcon name={item.icon} className="h-[1.15rem] w-[1.15rem]" />
                    </span>
                    <span className="font-display text-[1.025rem] leading-snug font-medium tracking-[-0.025em] text-ink transition-colors duration-300 group-hover:text-primary sm:text-[1.1rem]">
                      {item.title}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
