"use client";

import { ArrowUp, ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { scrollToTop } from "@/lib/scroll";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-[var(--footer-bg)]">
      <div className="shell py-14 md:py-18">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1.1fr] md:gap-10">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line-strong bg-tint">
                <span className="text-gradient font-display text-[0.8rem] font-semibold tracking-[-0.02em]">
                  PC
                </span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] text-ink">
                  {portfolio.displayName}
                </span>
                <span className="mt-1.5 font-mono text-[0.625rem] tracking-[0.16em] text-subtle uppercase">
                  Software Engineer · AI Builder
                </span>
              </span>
              <span className="sr-only">(back to top)</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{portfolio.footer.tagline}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-subtle">
              <MapPin aria-hidden="true" className="h-4 w-4 text-primary" />
              {portfolio.location}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[0.6875rem] tracking-[0.22em] text-subtle uppercase">Navigation</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {[
                { label: "Home", href: "#home" },
                ...portfolio.nav.slice(0, 7),
                { label: "Exploring", href: "#exploring" },
                ...portfolio.nav.slice(7),
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-sm text-muted transition-colors duration-300 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.6875rem] tracking-[0.22em] text-subtle uppercase">Connect</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="inline-flex max-w-full items-center gap-2.5 break-all text-muted transition-colors duration-300 hover:text-primary"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                  {portfolio.email}
                </a>
              </li>
              <li>
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-muted transition-colors duration-300 hover:text-primary"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0 text-primary" />
                  github.com/pradheepc05
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-muted transition-colors duration-300 hover:text-primary"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-primary" />
                  linkedin.com/in/pradheepc05
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={portfolio.resumeUrl}
                  download
                  className="inline-flex items-center gap-2.5 text-muted transition-colors duration-300 hover:text-primary"
                >
                  <FileDown aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line pt-7 text-xs text-subtle sm:grid sm:grid-cols-3 sm:items-center">
          <p className="sm:justify-self-start">© {YEAR} Pradheep C. All rights reserved.</p>
          <p className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase sm:justify-self-center sm:text-center">
            {portfolio.footer.note}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-ink-soft transition-colors duration-300 hover:border-line-hover hover:text-primary sm:justify-self-end"
          >
            Back to Top
            <ArrowUp
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
