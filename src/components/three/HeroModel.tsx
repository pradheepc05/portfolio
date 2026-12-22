"use client";

import { Float } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { SceneQuality } from "@/types";
import { energyShellFragmentShader, energyShellVertexShader } from "./shaders";
import type { PointerPosition } from "./usePointer";

interface HeroModelProps {
  quality: SceneQuality;
  reduced: boolean;
  pointer: RefObject<PointerPosition>;
}

const ACCENTS = {
  blue: "#8DB9F0",
  violet: "#E9E8F8",
  cyan: "#F5B69E",
} as const;

function useGlowTexture(): THREE.CanvasTexture | null {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;

    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;

    const context = canvas.getContext("2d");
    if (!context) return null;

    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(233, 232, 248, 0.95)");
    gradient.addColorStop(0.22, "rgba(141, 185, 240, 0.52)");
    gradient.addColorStop(0.52, "rgba(141, 185, 240, 0.16)");
    gradient.addColorStop(1, "rgba(5, 6, 11, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);

    const canvasTexture = new THREE.CanvasTexture(canvas);
    canvasTexture.colorSpace = THREE.SRGBColorSpace;
    return canvasTexture;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);

  return texture;
}

interface GlowProps {
  texture: THREE.Texture | null;
  color: string;
  opacity: number;
  scale: number;
  position?: [number, number, number];
}

function Glow({ texture, color, opacity, scale, position = [0, 0, 0] }: GlowProps) {
  if (!texture) return null;
  return (
    <sprite position={position} scale={[scale, scale, 1]}>
      <spriteMaterial
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </sprite>
  );
}

interface OrbitRingProps {
  radius: number;
  tilt: [number, number, number];
  color: string;
  speed: number;
  phase: number;
  satelliteSize: number;
  glowScale: number;
  glowTexture: THREE.Texture | null;
  reduced: boolean;
  segments: number;
}

function OrbitRing({
  radius,
  tilt,
  color,
  speed,
  phase,
  satelliteSize,
  glowScale,
  glowTexture,
  reduced,
  segments,
}: OrbitRingProps) {
  const spinnerRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reduced || !spinnerRef.current) return;
    spinnerRef.current.rotation.z += Math.min(delta, 0.05) * speed;
  });

  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.0065, 6, segments]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={spinnerRef} rotation={[0, 0, phase]}>
        <group position={[radius, 0, 0]}>
          <mesh>
            <icosahedronGeometry args={[satelliteSize, 1]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2.4}
              roughness={0.25}
              metalness={0.35}
            />
          </mesh>
          <Glow texture={glowTexture} color={color} opacity={0.62} scale={glowScale} />
        </group>
      </group>
    </group>
  );
}

/**
 * Procedural hero centrepiece: a faceted iridescent core, a noise-displaced
 * fresnel energy shell, a wireframe cradle and two orbiting satellites.
 * No external model or texture is required.
 */
export function HeroModel({ quality, reduced, pointer }: HeroModelProps) {
  const low = quality === "low";
  const width = useThree((state) => state.size.width);
  const narrow = width < 640;
  const desktop = width >= 1024;
  const wide = width >= 1280;

  const tiltRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cradleRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.ShaderMaterial>(null);
  const glowTexture = useGlowTexture();

  const energyUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmplitude: { value: 0.17 },
      uColorA: { value: new THREE.Color("#8DB9F0") },
      uColorB: { value: new THREE.Color("#E9E8F8") },
      uColorC: { value: new THREE.Color("#F5B69E") },
      uOpacity: { value: low ? 0.58 : 0.68 },
    }),
    [low],
  );

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    // Drive the shader through the material ref owned by three.js; the
    // memoized uniforms object stays untouched after render.
    const shell = shellRef.current;
    if (shell) shell.uniforms.uTime.value = reduced ? 0 : elapsed;

    if (reduced) return;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.16;
      coreRef.current.rotation.x = Math.sin(elapsed * 0.2) * 0.14;
    }

    if (cradleRef.current) {
      cradleRef.current.rotation.y -= dt * 0.07;
      cradleRef.current.rotation.z += dt * 0.03;
    }

    // Subtle pointer-reactive tilt of the whole assembly.
    if (tiltRef.current) {
      const damping = 1 - Math.exp(-dt * 2.4);
      const targetY = pointer.current.x * 0.22;
      const targetX = -pointer.current.y * 0.13;
      tiltRef.current.rotation.y += (targetY - tiltRef.current.rotation.y) * damping;
      tiltRef.current.rotation.x += (targetX - tiltRef.current.rotation.x) * damping;
    }
  });

  // Framing mirrors CameraRig: centred inside the mobile/tablet stage, shifted
  // right and scaled up once the canvas spans the full desktop hero.
  const position: [number, number, number] = desktop ? [wide ? 2.05 : 1.92, 0.04, 0] : [0, 0.05, 0];
  const scale = desktop ? (wide ? 0.88 : 0.8) : narrow ? 0.74 : 0.9;

  const assembly = (
    <>
      <Glow texture={glowTexture} color={ACCENTS.blue} opacity={low ? 0.36 : 0.46} scale={10.5} />

      {/* Faceted metallic crystal */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.02, 1]} />
        <meshPhysicalMaterial
          color="#101627"
          metalness={0.92}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.16}
          flatShading
          iridescence={0.18}
          iridescenceIOR={1.5}
          iridescenceThicknessMinimum={180}
          iridescenceThicknessMaximum={260}
          envMapIntensity={1.55}
        />
      </mesh>

      {/* Noise-displaced energy shell (custom GLSL) */}
      <mesh>
        <icosahedronGeometry args={[1.5, low ? 3 : 5]} />
        <shaderMaterial
          ref={shellRef}
          vertexShader={energyShellVertexShader}
          fragmentShader={energyShellFragmentShader}
          uniforms={energyUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Wireframe cradle */}
      <mesh ref={cradleRef} scale={1.34}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#8DB9F0" wireframe transparent opacity={0.13} depthWrite={false} />
      </mesh>

      <OrbitRing
        radius={2.2}
        tilt={[0.46, 0.16, 0.18]}
        color={ACCENTS.blue}
        speed={0.42}
        phase={0.6}
        satelliteSize={0.075}
        glowScale={1.5}
        glowTexture={glowTexture}
        reduced={reduced}
        segments={low ? 96 : 160}
      />
      <OrbitRing
        radius={2.82}
        tilt={[-0.34, 0.28, -0.52]}
        color={ACCENTS.violet}
        speed={-0.27}
        phase={2.4}
        satelliteSize={0.06}
        glowScale={1.25}
        glowTexture={glowTexture}
        reduced={reduced}
        segments={low ? 96 : 160}
      />
      <OrbitRing
        radius={3.35}
        tilt={[0.12, -0.4, 0.85]}
        color={ACCENTS.cyan}
        speed={0.18}
        phase={4.1}
        satelliteSize={0.042}
        glowScale={0.95}
        glowTexture={glowTexture}
        reduced={reduced}
        segments={low ? 80 : 140}
      />
    </>
  );

  return (
    <group position={position} scale={scale}>
      <group ref={tiltRef}>
        {reduced ? (
          assembly
        ) : (
          <Float
            speed={1.15}
            rotationIntensity={0.26}
            floatIntensity={0.55}
            floatingRange={[-0.1, 0.16]}
          >
            {assembly}
          </Float>
        )}
      </group>
    </group>
  );
}
