"use client";

import Image from "next/image";
import { useRef } from "react";
import { CalendarRange, GraduationCap, MapPin, School } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { useSectionReveal } from "@/hooks/useSectionReveal";

const facts = [
  {
    label: "Degree",
    value: portfolio.education.degree,
    icon: GraduationCap,
  },
  {
    label: "University",
    value: portfolio.education.institution,
    icon: School,
  },
  {
    label: "Duration",
    value: portfolio.education.period,
    icon: CalendarRange,
  },
  {
    label: "Location",
    value: portfolio.education.location,
    icon: MapPin,
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const [lead, ...rest] = portfolio.about.paragraphs;
  const { heading, subheading, subheadingAccent } = portfolio.about;
  const hasAccent = Boolean(subheadingAccent && subheading.endsWith(subheadingAccent));
  const titleLead = hasAccent
    ? subheading.slice(0, subheading.length - (subheadingAccent?.length ?? 0))
    : subheading;

  return (
    <section
      id="about"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="about-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <SectionTitle
          index="01"
          plain={heading}
          id="about-title"
          title={
            hasAccent ? (
              <>
                {titleLead}
                <Accent>{subheadingAccent}</Accent>
              </>
            ) : (
              subheading
            )
          }
        />

        <div className="mt-14 grid gap-12 lg:mt-18 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <aside className="lg:col-span-5 xl:col-span-4" data-reveal>
            <figure className="relative mx-auto max-w-[21rem] lg:sticky lg:top-28 lg:mx-0">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_20%,rgba(141,185,240,0.18),transparent_62%),radial-gradient(circle_at_80%_90%,rgba(245,182,158,0.1),transparent_60%)] blur-2xl"
                />
                <div className="glass overflow-hidden rounded-[1.9rem] p-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-surface">
                    <Image
                      src="/images/profile.webp"
                      alt="Generated monogram artwork for Pradheep C. Replace with a real photograph."
                      width={900}
                      height={1125}
                      sizes="(min-width: 1024px) 336px, (min-width: 640px) 420px, 86vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </figure>
          </aside>

          {/* Bio */}
          <div className="lg:col-span-7 xl:col-span-8">
            {lead ? (
              <p
                data-reveal
                className="text-[clamp(1.25rem,2.15vw,1.65rem)] leading-[1.5] font-medium tracking-[-0.015em] text-ink"
              >
                {lead}
              </p>
            ) : null}

            <div className="mt-7 space-y-5">
              {rest.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  data-reveal
                  className="max-w-2xl text-base leading-[1.8] text-muted md:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl
              data-reveal
              className="mt-12 grid grid-cols-1 gap-x-10 gap-y-7 border-t border-line pt-9 sm:grid-cols-2"
            >
              {facts.map((fact) => (
                <div key={fact.label} className="relative pl-14">
                  <dt className="font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 grid h-10 w-10 place-items-center rounded-xl border border-line bg-tint text-primary"
                    >
                      <fact.icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.6} />
                    </span>
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-[0.975rem] leading-snug font-medium text-ink-soft">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
