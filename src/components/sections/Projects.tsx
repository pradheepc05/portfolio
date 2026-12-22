"use client";

import { useRef, useState } from "react";
import { ArrowRight, ArrowUp, Layers } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Accent, SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { gsap, initGsap, ScrollTrigger, useGSAP } from "@/lib/animations";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  const [expanded, setExpanded] = useState(false);

  useSectionReveal(sectionRef);

  const { heading, intro, featuredHeading, moreHeading, moreNote, items } = portfolio.projects;
  const featured = items.filter((project) => project.featured);
  const more = items.filter((project) => !project.featured);
  const total = items.length;

  const stats = [
    { value: String(total).padStart(2, "0"), label: "Total Projects" },
    { value: String(featured.length).padStart(2, "0"), label: "Featured Projects" },
    { value: String(more.length).padStart(2, "0"), label: "Additional Projects" },
  ];

  /**
   * Progressive enhancement for the "More Projects" reveal.
   *
   * The extra projects are server-rendered and visible without JavaScript. Only
   * once GSAP is ready do we mark the section enhanced, collapse the extra grid
   * and let the toggle reveal it. Reduced-motion visitors get the same states
   * without any tweening.
   */
  useGSAP(
    () => {
      initGsap();
      const section = sectionRef.current;
      const root = moreRef.current;
      if (!section || !root) return;

      section.dataset.projectsEnhanced = "true";
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", root);
      gsap.set(root, { height: 0, autoAlpha: 0 });
      gsap.set(cards, { y: 34, autoAlpha: 0 });

      return () => {
        timelineRef.current?.kill();
        timelineRef.current = null;
      };
    },
    { scope: sectionRef },
  );

  const toggleMore = () => {
    const root = moreRef.current;
    if (!root) return;

    const next = !expanded;
    setExpanded(next);

    const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", root);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    timelineRef.current?.kill();
    timelineRef.current = null;
    gsap.killTweensOf([root, ...cards]);

    if (reduceMotion) {
      if (next) {
        gsap.set(root, { height: "auto", autoAlpha: 1, clearProps: "height" });
        gsap.set(cards, { clearProps: "transform,opacity,visibility" });
      } else {
        gsap.set(root, { height: 0, autoAlpha: 0 });
        gsap.set(cards, { y: 24, autoAlpha: 0 });
      }
      ScrollTrigger.refresh();
      return;
    }

    if (next) {
      // Reset card offsets before measuring so the target height is exact.
      gsap.set(cards, { y: 0, autoAlpha: 0 });
      gsap.set(root, { height: 0, autoAlpha: 1 });
      const targetHeight = root.scrollHeight;

      const tl = gsap.timeline({
        onComplete: () => {
          timelineRef.current = null;
          ScrollTrigger.refresh();
        },
      });
      timelineRef.current = tl;

      tl.to(
        root,
        { height: targetHeight, duration: 0.72, ease: "power3.inOut", clearProps: "height" },
        0,
      ).fromTo(
        cards,
        { y: 34, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
        0.08,
      );
      return;
    }

    const startHeight = root.offsetHeight;
    gsap.set(root, { height: startHeight, autoAlpha: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        timelineRef.current = null;
        gsap.set(root, { height: 0, autoAlpha: 0 });
        ScrollTrigger.refresh();
      },
    });
    timelineRef.current = tl;

    tl.to(
      cards,
      { y: 22, autoAlpha: 0, duration: 0.32, stagger: 0.035, ease: "power2.in" },
      0,
    ).to(root, { height: 0, duration: 0.58, ease: "power3.inOut" }, 0.08);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="projects-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionTitle
            index="03"
            plain={heading}
            id="projects-title"
            title={
              <>
                Turning Ideas into <Accent tone="gradient">Practical Software.</Accent>
              </>
            }
          >
            {intro}
          </SectionTitle>

          <ul
            data-reveal
            aria-label="Project statistics"
            className="grid w-full shrink-0 grid-cols-3 overflow-hidden rounded-[1.5rem] border border-line bg-[image:var(--panel-grad)] backdrop-blur-xl lg:w-[25rem]"
          >
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="flex flex-col justify-between gap-2.5 px-4 py-4 sm:px-5 sm:py-5 [&+li]:border-l [&+li]:border-line"
              >
                <span className="font-display text-[2rem] leading-none font-semibold tracking-[-0.04em] text-ink tabular-nums sm:text-[2.35rem]">
                  {stat.value}
                </span>
                <span className="font-mono text-[0.6rem] leading-[1.5] tracking-[0.14em] text-subtle uppercase">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Featured projects */}
        <div className="mt-12 flex items-center gap-4" data-reveal>
          <h3 className="font-mono text-[0.6875rem] tracking-[0.22em] text-primary uppercase">
            {featuredHeading}
          </h3>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="font-mono text-[0.6875rem] tracking-[0.18em] text-subtle uppercase">
            {String(featured.length).padStart(2, "0")} featured
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {featured.map((project, index) => (
            <div key={project.id} data-reveal className="h-full">
              <ProjectCard project={project} index={index} total={total} />
            </div>
          ))}
        </div>

        {/* More projects control */}
        <div className="mt-10 sm:mt-12" data-reveal>
          <div className="flex flex-col gap-6 rounded-[1.6rem] border border-line bg-[image:var(--cta-grad)] p-5 backdrop-blur-xl sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line-strong bg-tint text-primary"
              >
                <Layers className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <h3
                    id="more-projects-heading"
                    className="font-display text-xl leading-tight font-semibold tracking-[-0.03em] text-ink sm:text-[1.35rem]"
                  >
                    {moreHeading}
                  </h3>
                  <span className="rounded-full border border-line-strong bg-tint px-2.5 py-0.5 font-mono text-[0.625rem] tracking-[0.14em] text-subtle uppercase">
                    {String(more.length).padStart(2, "0")} additional
                  </span>
                </div>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{moreNote}</p>
              </div>
            </div>

            <div className="projects-toggle-wrap shrink-0">
              <Button
                type="button"
                size="md"
                aria-expanded={expanded}
                aria-controls="more-projects"
                onClick={toggleMore}
                className="w-full md:w-auto"
              >
                {expanded ? "Show Less" : "Explore More Projects"}
                {expanded ? (
                  <ArrowUp
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5"
                  />
                ) : (
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                  />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Additional projects, progressively collapsed by GSAP */}
        <div
          id="more-projects"
          ref={moreRef}
          role="region"
          aria-labelledby="more-projects-heading"
          className="overflow-hidden"
        >
          <div className="grid gap-6 pt-6 md:grid-cols-2 xl:gap-7">
            {more.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={featured.length + index}
                total={total}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
