"use client";

import { useRef } from "react";
import { Building2, CalendarRange } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { useSectionReveal } from "@/hooks/useSectionReveal";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const items = portfolio.experience.items;

  return (
    <section
      id="experience"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="experience-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <SectionTitle
          index="07"
          plain="Work Experience"
          id="experience-title"
          title={
            <>
              <Accent>Professional</Accent> Experience
            </>
          }
        />

        <ol className="relative mt-12 w-full lg:mt-16">
          {/* Timeline rail */}
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-[image:var(--rail-grad)]"
          />

          {items.map((item, index) => (
            <li
              key={`${item.company}-${item.period}`}
              data-reveal
              className="group relative pb-6 pl-10 last:pb-0 sm:pl-14"
            >
              {/* Node */}
              <span
                aria-hidden="true"
                className="absolute top-8 left-0 grid h-[15px] w-[15px] place-items-center rounded-full border border-line-strong bg-void shadow-[0_0_0_5px_var(--void)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary transition-[background-color,box-shadow] duration-500 group-hover:bg-peach group-hover:shadow-[0_0_12px_2px_rgba(245,182,158,0.6)]" />
              </span>

              <article className="rounded-[1.5rem] border border-line bg-[image:var(--panel-grad-soft)] p-6 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-line-hover sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-tint px-3.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.12em] text-ink-soft">
                    <CalendarRange aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                    {item.period}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.6875rem] tracking-[0.18em] text-subtle"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 text-[clamp(1.35rem,2.4vw,1.8rem)] leading-tight font-semibold tracking-[-0.035em] text-ink">
                  {item.role}
                </h3>
                <p className="mt-2 inline-flex items-center gap-2 text-[0.975rem] text-ink-soft">
                  <Building2 aria-hidden="true" className="h-4 w-4 text-primary" />
                  {item.company}
                </p>
                <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
