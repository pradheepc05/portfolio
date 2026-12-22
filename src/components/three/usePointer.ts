"use client";

import { useEffect, useRef, type RefObject } from "react";

export interface PointerPosition {
  /** Normalised horizontal pointer position, -1 (left) … 1 (right). */
  x: number;
  /** Normalised vertical pointer position, -1 (bottom) … 1 (top). */
  y: number;
}

/**
 * Window-level pointer tracking for the 3D scene.
 *
 * R3F's built-in `state.pointer` relies on events hitting the canvas, but the
 * canvas sits behind the hero copy with `pointer-events: none` so text stays
 * selectable. Listening on the window keeps the scene reactive everywhere and
 * performs no React state updates (only mutates a ref read inside `useFrame`).
 */
export function usePointerRef(): RefObject<PointerPosition> {
  const pointer = useRef<PointerPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return pointer;
}
