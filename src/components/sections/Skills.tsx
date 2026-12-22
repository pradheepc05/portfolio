"use client";

import { useRef } from "react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { PortfolioIcon } from "@/components/ui/icons";
import { useSectionReveal } from "@/hooks/useSectionReveal";

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { heading, groups } = portfolio.skills;

  return (
    <section
      id="skills"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="skills-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <SectionTitle
          index="04"
          plain={heading}
          id="skills-title"
          title={
            <>
              Technologies and tools I use to <Accent>build software.</Accent>
            </>
          }
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {groups.map((group, index) => {
            const isTrailingPair = groups.length === 5 && index >= 3;
            return (
              <article
                key={group.id}
                data-reveal
                className={
                  isTrailingPair
                    ? "group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-[image:var(--panel-grad-soft)] p-6 transition-colors duration-500 hover:border-line-hover sm:p-7 lg:col-span-3"
                    : "group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-[image:var(--panel-grad-soft)] p-6 transition-colors duration-500 hover:border-line-hover sm:p-7 lg:col-span-2"
                }
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(141,185,240,0.16),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <header className="relative flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line-strong bg-tint text-primary">
                      <PortfolioIcon name={group.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[1.05rem] leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-lg">
                      {group.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.6875rem] tracking-[0.16em] text-subtle tabular-nums"
                  >
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </header>

                <ul
                  className={
                    isTrailingPair
                      ? "relative mt-6 grid flex-1 content-start border-t border-line sm:grid-cols-1 lg:grid-cols-2 lg:gap-x-6 [&>li]:border-b [&>li]:border-line [&>li:last-child]:border-b-0 lg:[&>li:nth-last-child(2):nth-child(odd)]:border-b-0"
                      : "relative mt-6 flex-1 divide-y divide-line border-t border-line"
                  }
                >
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item.name}
                      className={
                        isTrailingPair && group.items.length % 2 === 1 && itemIndex === group.items.length - 1
                          ? "flex items-center gap-3.5 py-3 lg:col-span-2"
                          : "flex items-center gap-3.5 py-3"
                      }
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-tint text-muted transition-colors duration-300 group-hover:border-line-hover group-hover:text-primary">
                        <PortfolioIcon name={item.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-[0.95rem] leading-snug font-medium text-ink-soft">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
