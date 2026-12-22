"use client";

import { Component, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import type { SceneProps } from "./Scene";
import { SceneFallback } from "./SceneFallback";
import { PRELOADER_DONE_EVENT } from "@/lib/events";

type SceneComponent = ComponentType<SceneProps>;

/** Quick synchronous probe so unsupported devices never download three.js. */
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ?? canvas.getContext("webgl")) as
      | WebGL2RenderingContext
      | WebGLRenderingContext
      | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/** Catches renderer/context creation errors and swaps in the static fallback. */
class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Client-side gate for the WebGL scene.
 *
 * 1. Probes WebGL support; if unavailable, the CSS/SVG fallback stays forever.
 * 2. Waits for the preloader to finish, then lazy-loads the `Scene` chunk so
 *    three.js, drei and the shaders never block first paint or the initial JS.
 * 3. Falls back permanently if the chunk fails, the Canvas throws, or the
 *    browser loses the WebGL context later.
 */
export function HeroScene({ active, reduced, quality }: SceneProps) {
  const [Scene, setScene] = useState<SceneComponent | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!supportsWebGL()) {
      // Deferred one tick so the hydrated markup matches the server output;
      // the CSS fallback then takes over permanently.
      const timer = window.setTimeout(() => setUnavailable(true), 0);
      return () => window.clearTimeout(timer);
    }

    let cancelled = false;
    let started = false;

    const load = () => {
      if (started || cancelled) return;
      started = true;
      import("./Scene")
        .then((module) => {
          if (cancelled) return;
          setScene(() => module.default);
        })
        .catch(() => {
          if (!cancelled) setUnavailable(true);
        });
    };

    if (document.documentElement.dataset.preloader === "done") {
      load();
    } else {
      window.addEventListener(PRELOADER_DONE_EVENT, load, { once: true });
    }

    // Safety net: if the preloader event never arrives, load anyway.
    const timer = window.setTimeout(load, 2600);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener(PRELOADER_DONE_EVENT, load);
    };
  }, []);

  // If the context is lost after mount (GPU reset, driver crash) degrade cleanly.
  useEffect(() => {
    if (!Scene) return;
    const host = hostRef.current;
    if (!host) return;

    const onLost = (event: Event) => {
      event.preventDefault();
      setUnavailable(true);
    };

    host.addEventListener("webglcontextlost", onLost, true);
    return () => host.removeEventListener("webglcontextlost", onLost, true);
  }, [Scene]);

  return (
    <div ref={hostRef} className="absolute inset-0" aria-hidden="true" data-testid="hero-scene">
      {Scene && !unavailable ? (
        <SceneErrorBoundary fallback={<SceneFallback />}>
          <Scene active={active} reduced={reduced} quality={quality} />
        </SceneErrorBoundary>
      ) : (
        <SceneFallback loading={!unavailable} />
      )}
    </div>
  );
}
