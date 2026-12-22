"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, FileDown, GraduationCap, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { buttonStyles } from "@/components/ui/Button";
import { PortfolioIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroScene } from "@/components/three/HeroScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, initGsap, useGSAP, MOTION_OK } from "@/lib/animations";
import { PRELOADER_DONE_EVENT } from "@/lib/events";
import type { SceneQuality } from "@/types";

/**
 * Pick a scene quality tier once on the client:
 * "low" on phones/tablets, coarse-pointer (touch) devices, or machines with
 * little memory / few cores. Everything else gets the full scene.
 * Quality doesn't affect first-paint markup, so reading it in the state
 * initializer is hydration-safe (server renders the default "high").
 */
function detectQuality(): SceneQuality {
  if (typeof window === "undefined") return "high";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.innerWidth < 1024;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const low =
    narrow ||
    coarse ||
    (nav.deviceMemory ?? 8) <= 4 ||
    (navigator.hardwareConcurrency ?? 8) <= 4;
  return low ? "low" : "high";
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [quality] = useState<SceneQuality>(detectQuality);
  const [inView, setInView] = useState(true);

  /** Pause the WebGL frame loop whenever the hero is scrolled out of view. */
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.02 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /**
   * Entrance choreography, played once the preloader has left. Built only for
   * visitors who allow motion, so SSR markup is never left hidden.
   */
  useGSAP(
    () => {
      initGsap();
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);

        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        tl.from(q("[data-hero='eyebrow']"), { y: 16, autoAlpha: 0, duration: 0.7 }, 0)
          .from(
            q("[data-hero-line]"),
            { yPercent: 118, duration: 1.05, ease: "expo.out", stagger: 0.095 },
            0.08,
          )
          .from(q("[data-hero='stage']"), { autoAlpha: 0, duration: 1.4, ease: "power2.out" }, 0.2)
          .from(q("[data-hero='tagline']"), { y: 20, autoAlpha: 0, duration: 0.85 }, 0.5)
          .from(q("[data-hero='cta']"), { y: 16, autoAlpha: 0, duration: 0.8, stagger: 0.07 }, 0.62)
          .from(q("[data-hero='meta']"), { y: 12, autoAlpha: 0, duration: 0.8 }, 0.78)
          .from(q("[data-hero='cue']"), { autoAlpha: 0, duration: 0.7 }, 1.05);

        let played = false;
        const play = () => {
          if (played) return;
          played = true;
          tl.play(0);
        };

        if (document.documentElement.dataset.preloader === "done") {
          tl.delay(0.1).play(0);
        } else {
          window.addEventListener(PRELOADER_DONE_EVENT, play, { once: true });
        }

        // Safety net: if the preloader event never arrives, reveal anyway.
        const failsafe = window.setTimeout(play, 3800);

        return () => {
          window.clearTimeout(failsafe);
          window.removeEventListener(PRELOADER_DONE_EVENT, play);
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-clip outline-none"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[image:var(--hero-ambient)]" />
        <div className="hero-grid absolute inset-0 hidden opacity-80 lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-void" />
      </div>

      <div className="shell flex flex-1 flex-col pt-[calc(var(--nav-height)+1.75rem)] lg:pt-[var(--nav-height)]">
        <div className="lg:grid lg:min-h-[calc(100svh-var(--nav-height))] lg:grid-cols-12 lg:items-center">
          {/* Copy */}
          <div className="relative z-10 lg:col-span-7 lg:py-10 xl:py-14">
            <p
              data-hero="eyebrow"
              className="font-mono text-[0.6875rem] tracking-[0.24em] text-subtle uppercase"
            >
              # {portfolio.displayName}
            </p>

            <p
              data-hero="eyebrow"
              className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-line bg-tint px-3.5 py-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-ink-soft uppercase backdrop-blur-md"
            >
              <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-peach opacity-65" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-peach" />
              </span>
              {portfolio.availability}
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.3rem,5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.048em] text-ink xl:mt-7"
            >
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span data-hero-line className="block">
                  {portfolio.roleLead}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span data-hero-line className="block">
                  <em className="text-gradient pr-[0.06em] font-serif font-normal tracking-[-0.02em] italic">
                    {portfolio.roleFocus}
                  </em>
                </span>
              </span>
            </h1>

            <p
              data-hero="tagline"
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl"
            >
              {portfolio.tagline}
            </p>

            <p
              data-hero="tagline"
              className="mt-3 max-w-xl text-base leading-relaxed text-muted md:text-[1.0625rem]"
            >
              {portfolio.taglineSecondary}
            </p>

            <ul
              data-hero="cta"
              aria-label="Technical interests"
              className="mt-6 flex flex-wrap gap-2"
            >
              {portfolio.interests.map((interest) => (
                <li key={interest.label}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-tint px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink-soft backdrop-blur-md transition-colors duration-300 hover:border-line-hover hover:text-ink">
                    <PortfolioIcon name={interest.icon} className="h-3.5 w-3.5 text-primary" />
                    {interest.label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div data-hero="cta">
                <Magnetic strength={0.18}>
                  <a href="#projects" className={buttonStyles({ size: "lg" })}>
                    Explore Projects
                    <ArrowDown
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5"
                    />
                  </a>
                </Magnetic>
              </div>
              <div data-hero="cta">
                <Magnetic strength={0.18}>
                  <a
                    href={portfolio.resumeUrl}
                    download
                    className={buttonStyles({ variant: "outline", size: "lg" })}
                  >
                    Download Resume
                    <FileDown
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>

            <dl
              data-hero="meta"
              className="mt-7 flex flex-col gap-x-8 gap-y-3 text-sm text-muted sm:flex-row sm:flex-wrap xl:mt-9"
            >
              <div className="flex items-start gap-2.5">
                <dt className="sr-only">Education</dt>
                <dd className="inline-flex items-start gap-2.5">
                  <GraduationCap
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={1.6}
                  />
                  <span>
                    {portfolio.education.degree}{" "}
                    <span aria-hidden="true" className="text-subtle">
                      ·
                    </span>{" "}
                    {portfolio.education.institution}{" "}
                    <span aria-hidden="true" className="text-subtle">
                      ·
                    </span>{" "}
                    <span className="whitespace-nowrap text-subtle">
                      {portfolio.education.period}
                    </span>
                  </span>
                </dd>
              </div>
              <div className="flex items-center gap-2.5">
                <dt className="sr-only">Location</dt>
                <dd className="inline-flex items-center gap-2.5">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} />
                  {portfolio.location}
                </dd>
              </div>
            </dl>
          </div>

          {/*
            3D stage.
            - Below 1024px: an in-flow box below the copy so the artwork never
              competes with the text on small screens.
            - 1024px and up: absolutely positioned across the whole hero, behind
              the copy, with `pointer-events: none` so links stay clickable.
          */}
          <div
            data-hero="stage"
            className="pointer-events-none relative mt-8 h-[50svh] min-h-[330px] w-full sm:h-[56svh] lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:min-h-0"
          >
            <HeroScene active={inView} reduced={reduced} quality={quality} />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-7 hidden [@media(min-width:1024px)_and_(min-height:840px)]:block">
          <div className="shell">
            <a
              data-hero="cue"
              href="#about"
              className="pointer-events-auto inline-flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.22em] text-subtle uppercase transition-colors duration-300 hover:text-ink-soft"
            >
              <span aria-hidden="true" className="relative block h-9 w-px overflow-hidden bg-line-strong">
                <span className="absolute inset-0 block origin-top animate-scroll-line bg-gradient-to-b from-primary via-peach to-transparent" />
              </span>
              Scroll to explore
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
