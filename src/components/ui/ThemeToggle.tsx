"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export const THEME_STORAGE_KEY = "pradheep-theme";
const THEME_EVENT = "pradheep-theme-change";

type Theme = "dark" | "light";

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function subscribeTheme(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    const next: Theme = event.newValue === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    onChange();
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

function subscribeHydration(): () => void {
  return () => {};
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in private modes; the toggle still works.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

/**
 * Dark / light mode switch.
 *
 * The initial theme is applied before hydration by the inline script in the
 * root layout (no flash of the wrong palette). Using useSyncExternalStore keeps
 * React synchronized with the DOM without cascading effect renders.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const mounted = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );

  const isLight = theme === "light";

  const toggle = () => {
    applyTheme(isLight ? "dark" : "light");
  };

  const label = mounted
    ? isLight
      ? "Switch to dark mode"
      : "Switch to light mode"
    : "Toggle color theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong bg-tint text-primary transition-[color,background-color,border-color] duration-300 hover:border-line-hover hover:bg-tint-hover hover:text-ink",
        className,
      )}
    >
      {mounted && isLight ? (
        <Sun aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" />
      ) : (
        <Moon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" />
      )}
    </button>
  );
}
