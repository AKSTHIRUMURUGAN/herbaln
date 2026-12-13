"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float } from "@react-three/drei";
import type * as THREE from "three";

function ApothecaryVesselMesh({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetRotY = scrollProgress * Math.PI * 1.2 + 0.35;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 3.5);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.22}>
      <group ref={groupRef} position={[0, -0.15, 0]}>
        {/* Matte Deep Eucalyptus Apothecary Jar Body */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.92, 0.88, 1.65, 48]} />
          <meshStandardMaterial
            color="#1A3431"
            roughness={0.38}
            metalness={0.08}
          />
        </mesh>

        {/* Subtle Recessed Mineral Vellum Label Band */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.928, 0.928, 0.88, 48, 1, true]} />
          <meshStandardMaterial
            color="#F7F5F0"
            roughness={0.75}
            metalness={0.02}
          />
        </mesh>

        {/* Neck Collar */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.74, 0.82, 0.2, 48]} />
          <meshStandardMaterial color="#131B1A" roughness={0.45} metalness={0.1} />
        </mesh>

        {/* Burnished Ochre Cap */}
        <mesh castShadow position={[0, 1.12, 0]}>
          <cylinderGeometry args={[0.78, 0.78, 0.32, 48]} />
          <meshStandardMaterial
            color="#9E5A2B"
            roughness={0.28}
            metalness={0.45}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function BotanicalVessel3D({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (!mounted || reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="space-y-2">
          <div className="mx-auto h-36 w-28 rounded-xl bg-primary shadow-md flex items-center justify-center">
            <span className="font-serif text-sm text-primary-foreground tracking-wide">
              Herbal N
            </span>
          </div>
          <p className="text-xs font-mono text-muted-foreground">100 g · Traditional Formulation</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full min-h-[320px] sm:min-h-[380px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.4, 4.2], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.3} castShadow />
        <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#EFECE5" />
        <Suspense fallback={null}>
          <ApothecaryVesselMesh scrollProgress={scrollProgress} />
          <ContactShadows
            position={[0, -1.05, 0]}
            opacity={0.28}
            scale={5}
            blur={2.4}
            far={2.5}
          />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
