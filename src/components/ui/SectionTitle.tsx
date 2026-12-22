import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  /** Two-digit position in the page sequence, e.g. "02". */
  index: string;
  /** Heading content; pass a ReactNode to italicise an accent word. */
  title: ReactNode;
  /** Plain-text version of the title for the accessible name. */
  plain: string;
  /** id applied to the <h2>; sections link to it with aria-labelledby. */
  id: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Shared editorial section header: sequence number + rule + display heading.
 * `data-reveal` hooks are picked up by the section's reveal timeline.
 */
export function SectionTitle({ index, title, plain, id, children, className }: SectionTitleProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      <div className="flex items-center gap-4" data-reveal>
        <span className="font-mono text-xs tracking-[0.2em] text-primary">{index}</span>
        <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
        <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
          {plain}
        </span>
      </div>
      <h2
        id={id}
        data-reveal
        className="mt-5 text-[clamp(2.3rem,5.2vw,4.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink"
      >
        {title}
      </h2>
      {children ? (
        <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {children}
        </p>
      ) : null}
    </header>
  );
}

/** Italic serif accent used sparingly inside display headings. */
export function Accent({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "gradient" }) {
  return (
    <em
      className={cn(
        "font-serif font-normal tracking-[-0.02em] italic",
        tone === "gradient" ? "text-gradient" : "text-ink-soft",
      )}
    >
      {children}
    </em>
  );
}
