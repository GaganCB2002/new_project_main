"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { GlassVideoPanel } from "./GlassVideoPanel";
import { Particles } from "./Particles";
import { Aurora } from "./Aurora";

function InnerScene({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  return (
    <>
      <color attach="background" args={["#F1F4F9"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} />
      <directionalLight position={[-3, 4, 3]} intensity={0.7} />
      <pointLight position={[0, 3, 0]} intensity={0.9} color="#4338CA" />
      <pointLight position={[-3, -1, 1]} intensity={0.4} color="#F59E0B" />
      <pointLight position={[3, -1, 1]} intensity={0.4} color="#0D9488" />
      <Environment preset="city" />

      <Aurora />
      <Particles />

      <ContactShadows
        position={[0, -3.5, 0]}
        opacity={0.25}
        scale={30}
        blur={3}
        far={6}
        color="#8888aa"
      />
    </>
  );
}

export function Scene({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 32 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        <InnerScene progressRef={progressRef} />
      </Suspense>
    </Canvas>
  );
}
