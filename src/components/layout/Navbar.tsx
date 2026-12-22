"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { PRELOADER_DONE_EVENT } from "@/lib/events";
import { gsap, initGsap, useGSAP } from "@/lib/animations";
import { setScrollLock } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const SECTION_IDS = portfolio.nav.map((item) => item.href.slice(1));

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);

  /* ---------------- scroll state + scrollspy ---------------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!("IntersectionObserver" in window)) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    // A thin horizontal band around the middle of the viewport decides which
    // section is "current". Once the band is back in the hero, nothing is active.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          } else {
            setActive((current) => (current === entry.target.id ? "" : current));
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    SECTION_IDS.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* ---------------- header entrance after the preloader ---------------- */
  useGSAP(
    () => {
      initGsap();
      const header = headerRef.current;
      if (!header) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const reveal = () => {
        gsap.fromTo(
          header,
          { y: -22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", clearProps: "transform,opacity,visibility" },
        );
      };

      if (document.documentElement.dataset.preloader === "done") {
        reveal();
        return;
      }

      const onChange = () => reveal();
      const observer = new MutationObserver(() => {
        if (document.documentElement.dataset.preloader === "done") {
          observer.disconnect();
          reveal();
        }
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-preloader"] });
      window.addEventListener(PRELOADER_DONE_EVENT, onChange, { once: true });

      return () => {
        observer.disconnect();
        window.removeEventListener(PRELOADER_DONE_EVENT, onChange);
      };
    },
    { scope: headerRef },
  );

  /* ---------------- mobile menu: open / close + animation ---------------- */
  const openMenu = useCallback(() => {
    setMenuMounted(true);
    setOpen(true);
  }, []);

  const focusPendingTarget = useCallback(() => {
    const target = pendingTarget.current;
    pendingTarget.current = null;
    if (!target) {
      // Closed without navigating (toggle button, Escape, viewport resize):
      // return focus to the control that opened the menu.
      toggleRef.current?.focus({ preventScroll: true });
      return;
    }
    document.getElementById(target)?.focus({ preventScroll: true });
  }, []);

  /**
   * Closes the menu. With reduced motion there is no exit animation, so the
   * overlay unmounts immediately and focus moves straight to the destination
   * (or back to the toggle). Otherwise the effect below plays the exit and
   * unmounts on completion.
   */
  const closeMenu = useCallback(() => {
    setOpen(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMenuMounted(false);
      focusPendingTarget();
    }
  }, [focusPendingTarget]);

  const handleMenuNavigate = useCallback((hash: string) => {
    pendingTarget.current = hash.replace(/^#/, "");
    setScrollLock("menu", false);
    closeMenu();
  }, [closeMenu]);

  useEffect(() => {
    if (!menuMounted) return;
    const el = menuRef.current;
    if (!el) return;

    initGsap();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = el.querySelectorAll<HTMLElement>("[data-menu-item]");

    if (open) {
      setScrollLock("menu", true);

      const focusFirst = () => {
        const firstFocusable = el.querySelector<HTMLElement>('a[href], button:not([disabled])');
        firstFocusable?.focus({ preventScroll: true });
      };
      if (reduced) {
        gsap.set(el, { yPercent: 0, autoAlpha: 1 });
        gsap.set(items, { y: 0, autoAlpha: 1 });
        focusFirst();
        return () => setScrollLock("menu", false);
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.set(el, { autoAlpha: 1, yPercent: -100 })
        .to(el, { yPercent: 0, duration: 0.62, ease: "expo.out" })
        .fromTo(
          items,
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.045, clearProps: "transform,opacity,visibility" },
          0.12,
        )
        .add(focusFirst, 0.2);

      return () => {
        tl.kill();
        setScrollLock("menu", false);
      };
    }

    // Closing: play the exit, then unmount. Scroll is released right away so
    // the page is usable the moment the menu starts to leave.
    setScrollLock("menu", false);

    if (reduced) {
      // closeMenu() already unmounted the overlay in reduced-motion mode.
      return;
    }

    const out = gsap.timeline({
      defaults: { ease: "power2.in" },
      onComplete: () => {
        setMenuMounted(false);
        focusPendingTarget();
      },
    });
    out
      .to(items, { y: -12, autoAlpha: 0, duration: 0.2, stagger: 0.018 })
      .to(el, { yPercent: -100, duration: 0.42, ease: "power3.inOut" }, 0.08)
      .set(el, { autoAlpha: 0 });

    return () => {
      out.kill();
    };
  }, [open, menuMounted, focusPendingTarget]);

  // Keyboard support while the menu is mounted: Escape closes, Tab is trapped.
  useEffect(() => {
    if (!menuMounted || !open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        toggleRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key !== "Tab") return;
      const menu = menuRef.current;
      if (!menu) return;
      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((node) => node.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeEl = document.activeElement;

      // The toggle button lives in the header above the overlay, so allow it
      // into the tab cycle as well; everything behind the menu is unreachable.
      if (event.shiftKey && (activeEl === first || activeEl === toggleRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        toggleRef.current?.focus();
      } else if (!event.shiftKey && activeEl === toggleRef.current) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuMounted, open, closeMenu]);

  // Close the menu if the viewport grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [closeMenu]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-line bg-[color:var(--nav-bg)] backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[var(--nav-height)] items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 rounded-xl"
            onClick={() => {
              if (open) closeMenu();
            }}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line-strong bg-tint transition-colors duration-300 group-hover:border-line-strong group-hover:bg-tint-hover">
              <span className="text-gradient font-display text-[0.8rem] font-semibold tracking-[-0.02em]">
                PC
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] text-ink">
                {portfolio.displayName}
              </span>
              <span className="mt-1.5 hidden font-mono text-[0.625rem] tracking-[0.14em] text-subtle uppercase xl:block">
                Software Engineer · AI Builder
              </span>
            </span>
            <span className="sr-only">(back to top)</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {portfolio.nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative inline-flex items-center whitespace-nowrap rounded-full px-2 py-2 text-[0.78rem] font-medium transition-colors duration-300 xl:px-3 xl:text-sm",
                        isActive ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-2 bottom-0.5 h-px origin-left bg-primary transition-transform duration-500 ease-[var(--ease-out-expo)] xl:inset-x-3",
                          isActive ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pradheep C. on GitHub (opens in a new tab)"
              className="hidden h-10 w-10 place-items-center rounded-full border border-line-strong bg-tint text-muted transition-colors duration-300 hover:border-line-hover hover:bg-tint-hover hover:text-primary xl:grid"
            >
              <GitHubIcon className="h-[1.05rem] w-[1.05rem]" />
            </a>
            <a
              href="#contact"
              className="hidden h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold whitespace-nowrap text-void transition-colors duration-300 hover:bg-[var(--ink-hover)] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => (open ? closeMenu() : openMenu())}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-tint text-ink transition-colors duration-300 hover:bg-tint-hover lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" />
              ) : (
                <Menu aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll progress: pure CSS scroll-driven animation where supported. */}
        <span aria-hidden="true" className="scroll-progress" />
      </header>

      {menuMounted ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-state={open ? "open" : "closing"}
          className="invisible fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[color:var(--menu-bg)] pt-[var(--nav-height)] text-ink opacity-0 backdrop-blur-2xl lg:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_46%_at_82%_8%,rgba(141,185,240,0.14),transparent_70%),radial-gradient(ellipse_50%_40%_at_10%_92%,rgba(245,182,158,0.08),transparent_70%)]"
          />

          <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col justify-center py-10">
            <p
              data-menu-item
              className="font-mono text-[0.6875rem] tracking-[0.24em] text-subtle uppercase"
            >
              Navigate
            </p>
            <ul className="mt-7 flex flex-col">
              {[{ label: "Home", href: "#home" }, ...portfolio.nav].map((item, index) => (
                <li
                  key={item.href}
                  data-menu-item
                  className="border-b border-line last:border-b-0"
                >
                  <a
                    href={item.href}
                    onClick={() => handleMenuNavigate(item.href)}
                    className="group flex items-baseline justify-between gap-6 py-3.5 outline-offset-[-2px]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-primary">
                        {String(index).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[clamp(1.9rem,7.4vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.04em] text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 group-hover:text-primary">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-subtle transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            data-menu-item
            className="shell relative flex flex-col gap-4 border-t border-line pt-7 pb-[max(2rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between"
          >
            <a
              href={`mailto:${portfolio.email}`}
              onClick={closeMenu}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {portfolio.email}
            </a>
            <div className="flex items-center gap-3">
              <a
                href={portfolio.resumeUrl}
                download
                onClick={closeMenu}
                className="inline-flex h-10 items-center rounded-full border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:bg-tint-hover"
              >
                Résumé
              </a>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                onClick={closeMenu}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-tint-hover"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-void transition-colors hover:bg-[var(--ink-hover)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
