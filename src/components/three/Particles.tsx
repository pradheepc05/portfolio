"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { SceneQuality } from "@/types";
import { particlesFragmentShader, particlesVertexShader } from "./shaders";

interface ParticlesProps {
  quality: SceneQuality;
  reduced: boolean;
}

const PALETTE = ["#8DB9F0", "#8DB9F0", "#E9E8F8", "#E9E8F8", "#F5B69E"];

/**
 * Small deterministic PRNG (mulberry32). The star field is generated from a
 * fixed seed so renders are pure and every visitor sees the same sky.
 */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * One-draw-call particle field. Positions, colours, sizes and twinkle phases
 * are baked once into buffer attributes and animated on the GPU.
 */
export function Particles({ quality, reduced }: ParticlesProps) {
  const low = quality === "low";
  const count = low ? 340 : 950;
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pixelRatio = useThree((state) => state.gl.getPixelRatio());

  const geometry = useMemo(() => {
    const random = createRandom(0x5eed + count);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const palette = PALETTE.map((hex) => new THREE.Color(hex));

    for (let i = 0; i < count; i += 1) {
      // Wide, slightly flattened shell; keeps the space around the core clear.
      const radius = 2.7 + Math.pow(random(), 0.7) * 7.4;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.62;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.72 - 2.2;

      const color = palette[Math.floor(random() * palette.length)] ?? palette[0];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = 0.9 + random() * 2.3;
      phases[i] = random() * Math.PI * 2;
    }

    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    buffer.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    buffer.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    buffer.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return buffer;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: low ? 0.85 : 1.05 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: low ? 0.82 : 0.95 },
    }),
    [low, pixelRatio],
  );

  useFrame((state, delta) => {
    if (reduced) return;
    // Mutate through the material ref (owned by three.js) rather than the
    // memoized uniforms object, which keeps renders pure.
    const material = materialRef.current;
    if (material) material.uniforms.uTime.value = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.014;
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={particlesVertexShader}
          fragmentShader={particlesFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
