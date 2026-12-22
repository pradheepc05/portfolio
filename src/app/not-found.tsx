import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_70%_30%,rgba(141,185,240,0.16),transparent_66%),radial-gradient(ellipse_40%_36%_at_15%_80%,rgba(245,182,158,0.08),transparent_70%)]"
      />

      <div className="shell py-32">
        <p className="font-mono text-[0.6875rem] tracking-[0.24em] text-peach uppercase">Error 404</p>
        <p
          aria-hidden="true"
          className="mt-6 font-display text-[clamp(6rem,22vw,13rem)] leading-[0.82] font-semibold tracking-[-0.07em] text-gradient"
        >
          404
        </p>
        <h1 className="mt-8 max-w-xl text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
          This page drifted out of orbit.
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
          The address may be mistyped, or the page has moved. Let&apos;s get you back to the
          portfolio.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[0.9375rem] font-semibold text-void transition-colors duration-300 hover:bg-[var(--ink-hover)]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex h-12 items-center rounded-full border border-line-strong bg-tint px-6 text-[0.9375rem] font-semibold text-ink backdrop-blur-md transition-colors duration-300 hover:border-line-hover hover:bg-tint-hover"
          >
            Go to contact
          </Link>
        </div>
      </div>
    </section>
  );
}
