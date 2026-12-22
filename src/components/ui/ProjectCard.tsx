"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import { ArrowUpRight, Link2 } from "lucide-react";
import type { Accent, Project } from "@/types";
import { GitHubIcon } from "@/components/ui/icons";

/** Accent palette per project, written to CSS variables for border/glow effects. */
const PROJECT_ACCENTS: Record<Accent, { hex: string; rgb: string }> = {
  blue: { hex: "#8DB9F0", rgb: "141, 185, 240" },
  violet: { hex: "#E9E8F8", rgb: "233, 232, 248" },
  cyan: { hex: "#F5B69E", rgb: "245, 182, 158" },
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

interface ProjectCardProps {
  project: Project;
  /** Zero-based position across the full project list. */
  index: number;
  /** Total number of projects, shown alongside the card's number. */
  total: number;
}

export function ProjectCard({ project, index, total }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const palette = PROJECT_ACCENTS[project.accent];
  const number = String(index + 1).padStart(2, "0");

  const accentStyle = {
    "--accent": palette.hex,
    "--accent-rgb": palette.rgb,
  } as CSSProperties;

  /**
   * Subtle pointer-tracked 3D tilt + spotlight. Fine mouse pointers only, and
   * never under reduced motion. CSS variables are written directly to the node
   * so pointer movement never re-renders React.
   */
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = clamp01((event.clientX - rect.left) / rect.width);
    const py = clamp01((event.clientY - rect.top) / rect.height);

    card.style.setProperty("--tilt-x", `${((0.5 - py) * 4.5).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${((px - 0.5) * 6).toFixed(2)}deg`);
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

  const hasFooter = project.links.length > 0 || Boolean(project.linksNote);

  return (
    <article
      ref={cardRef}
      data-project-card
      style={accentStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      className="project-card group flex h-full flex-col"
    >
      {/* Animated gradient border + pointer spotlight */}
      <span aria-hidden="true" className="project-card__border" />
      <span aria-hidden="true" className="project-card__glow" />

      {/* Cover artwork */}
      <div className="project-card__cover relative aspect-[16/10] overflow-hidden border-b border-line bg-surface">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1280px) 40vw, (min-width: 768px) 48vw, 92vw"
            className="project-card__media object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid h-full w-full place-items-center bg-[radial-gradient(ellipse_at_30%_20%,rgba(141,185,240,0.25),transparent_60%)]"
          >
            <span className="font-display text-5xl font-semibold tracking-[-0.05em] text-ink/80">
              {project.monogram}
            </span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,11,0.56)_0%,rgba(5,6,11,0.04)_34%,rgba(5,6,11,0.1)_56%,rgba(5,6,11,0.9)_100%)]"
        />

        <div className="absolute inset-x-3.5 top-3.5 z-20 flex flex-wrap items-start justify-between gap-2">
          {project.status ? (
            <span
              className="project-status"
              data-tone={project.statusTone ?? "neutral"}
            >
              <span aria-hidden="true" className="project-status__dot" />
              {project.status}
            </span>
          ) : (
            <span aria-hidden="true" />
          )}

          {project.imageIsPlaceholder ? (
            <span className="project-placeholder">Placeholder artwork</span>
          ) : null}
        </div>

        <div className="absolute inset-x-3.5 bottom-3.5 z-20 flex items-end justify-between gap-3">
          <span className="project-index">
            <span className="project-index__number">{number}</span>
            <span className="project-index__total">/ {String(total).padStart(2, "0")}</span>
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.625rem] leading-relaxed tracking-[0.18em] uppercase">
          {project.category ? (
            <>
              <span aria-hidden="true" className="project-card__bullet h-1.5 w-1.5 rounded-full" />
              <span className="text-primary">{project.category}</span>
            </>
          ) : (
            <span className="text-subtle">Project {number}</span>
          )}
        </p>

        <h3 className="mt-3 font-display text-[1.5rem] leading-[1.1] font-semibold tracking-[-0.035em] text-ink sm:text-[1.6rem]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-[0.92rem] leading-snug font-medium text-ink-soft">
          {project.tagline}
        </p>

        <p className="mt-3 max-w-prose text-[0.9rem] leading-relaxed text-muted">
          {project.description}
        </p>

        {project.features.length > 0 ? (
          <div className="mt-5 border-t border-line pt-4.5">
            <p className="font-mono text-[0.625rem] tracking-[0.2em] text-subtle uppercase">
              Key Features
            </p>
            <ul
              aria-label={`Key features of ${project.title}`}
              className="project-card__features mt-3"
            >
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-[0.83rem] leading-snug text-ink-soft"
                >
                  <span
                    aria-hidden="true"
                    className="project-card__bullet mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {project.tech.length > 0 ? (
          <div className="mt-5 border-t border-line pt-4.5">
            <p className="font-mono text-[0.625rem] tracking-[0.2em] text-subtle uppercase">
              {project.techLabel}
            </p>
            <ul
              aria-label={`${project.techLabel} for ${project.title}`}
              className="mt-3 flex flex-wrap gap-1.5"
            >
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-tint px-2.5 py-1 font-mono text-[0.65rem] leading-none text-ink-soft transition-colors duration-300 group-hover:border-line-strong group-hover:text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {hasFooter ? (
          <div className="mt-auto pt-6">
            {project.links.length > 0 ? (
              <ul
                aria-label={`Links for ${project.title}`}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm"
              >
                {project.links.map((link) =>
                  link.kind === "github" ? (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm font-medium text-ink-soft transition-colors duration-300 hover:text-primary"
                      >
                        <GitHubIcon className="h-4 w-4 text-primary" />
                        {link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ) : (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-sm font-medium text-ink-soft transition-colors duration-300 hover:text-primary"
                      >
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-primary" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ),
                )}
              </ul>
            ) : project.linksNote ? (
              <p className="flex items-center gap-2 border-t border-line pt-4 text-xs leading-relaxed text-subtle">
                <Link2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                {project.linksNote}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
