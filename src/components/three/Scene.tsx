"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, type RefObject } from "react";
import * as THREE from "three";
import type { SceneQuality } from "@/types";
import { HeroModel } from "./HeroModel";
import { Particles } from "./Particles";
import { usePointerRef, type PointerPosition } from "./usePointer";

export interface SceneProps {
  /** True only while the hero is on screen (stops rendering when scrolled away). */
  active: boolean;
  /** Respects `prefers-reduced-motion`: renders one static, untwinkling frame. */
  reduced: boolean;
  quality: SceneQuality;
}

/**
 * Smooth pointer-following camera.
 *
 * - Below 1024px the canvas is its own box beneath the hero copy, so the
 *   assembly is framed dead-centre.
 * - From 1024px up the canvas fills the hero and the assembly sits on the right,
 *   leaving the left column clear for text.
 * - Frame-rate independent damping with pre-allocated vectors: no garbage per frame.
 */
function CameraRig({ reduced, pointer }: { reduced: boolean; pointer: RefObject<PointerPosition> }) {
  const width = useThree((state) => state.size.width);
  const camera = useThree((state) => state.camera);
  const desktop = width >= 1024;

  const base = useMemo(() => {
    if (!desktop) return { x: 0, y: 0.14, z: 8.6, lx: 0, ly: -0.04 };
    const wide = width >= 1280;
    return {
      x: wide ? 0.45 : 0.35,
      y: 0.12,
      z: wide ? 7.6 : 8.0,
      lx: wide ? 1.12 : 1.05,
      ly: 0.02,
    };
  }, [desktop, width]);

  const amplitude = desktop ? { x: 0.42, y: 0.26 } : { x: 0.2, y: 0.12 };

  const desired = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  // Snap to the framed position before the first painted frame.
  useLayoutEffect(() => {
    look.set(base.lx, base.ly, 0);
    camera.position.set(base.x, base.y, base.z);
    camera.lookAt(look);
  }, [camera, base, look]);

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    const pointerX = reduced ? 0 : pointer.current.x;
    const pointerY = reduced ? 0 : pointer.current.y;
    const driftX = reduced ? 0 : Math.sin(elapsed * 0.17) * 0.12;
    const driftY = reduced ? 0 : Math.cos(elapsed * 0.14) * 0.07;

    desired.set(base.x + pointerX * amplitude.x + driftX, base.y + pointerY * amplitude.y + driftY, base.z);

    if (reduced) {
      camera.position.copy(desired);
    } else {
      const damping = 1 - Math.exp(-Math.min(delta, 0.05) * 2.6);
      camera.position.lerp(desired, damping);
    }

    camera.lookAt(look);
  });

  return null;
}

/**
 * Lazy-loaded WebGL hero. The Canvas owns its renderer, scene and camera.
 * `frameloop` drops to `demand` when the hero is off-screen or motion is
 * reduced, so the GPU never renders frames nobody can see.
 */
export default function Scene({ active, reduced, quality }: SceneProps) {
  const low = quality === "low";
  const pointer = usePointerRef();

  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      dpr={[1, low ? 1.35 : 1.75]}
      camera={{ fov: 38, near: 0.1, far: 80, position: [0, 0.14, 8.6] }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <CameraRig reduced={reduced} pointer={pointer} />

      <ambientLight intensity={0.35} />
      <pointLight position={[4, 2.5, 4]} intensity={38} color="#8DB9F0" decay={2} />
      <pointLight position={[-4.5, -1.5, 2.5]} intensity={26} color="#E9E8F8" decay={2} />

      {/* Image-based lighting rendered once from local lightformers: no network fetch. */}
      <Environment resolution={low ? 128 : 256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#E9E8F8" position={[0, 4, 3]} scale={[7, 1.6, 1]} />
        <Lightformer form="rect" intensity={2.4} color="#8DB9F0" position={[-5, 0.5, 2]} scale={[1.8, 6, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#E9E8F8" position={[5, 1, 1.5]} scale={[1.8, 5, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#F5B69E" position={[0, -4, 2]} scale={[6, 1.4, 1]} />
      </Environment>

      <Particles quality={quality} reduced={reduced} />
      <HeroModel quality={quality} reduced={reduced} pointer={pointer} />
    </Canvas>
  );
}
