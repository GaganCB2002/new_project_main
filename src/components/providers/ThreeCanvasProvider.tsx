"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { usePathname } from "next/navigation";

// A dynamic background scene that slowly animates
function BackgroundScene() {
  const sphereRef = useRef<THREE.Mesh>(null);

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      
      {/* Abstract floating shapes in the background */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 64, 64]} position={[-3, 1, -5]} scale={1.5}>
          <MeshDistortMaterial
            color="#4f46e5"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      </Float>

      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <Sphere args={[1, 64, 64]} position={[4, -2, -6]} scale={1.2}>
          <MeshDistortMaterial
            color="#ec4899"
            attach="material"
            distort={0.3}
            speed={1.5}
            roughness={0.1}
            metalness={0.9}
          />
        </Sphere>
      </Float>
    </>
  );
}

export function ThreeCanvasProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // We might want to hide the global 3D background on the dashboard pages
  const isDashboard = pathname?.startsWith("/dashboard") || pathname?.startsWith("/habits");

  return (
    <>
      {/* Fixed background canvas */}
      {!isDashboard && (
        <div className="fixed inset-0 z-[-1] bg-black pointer-events-none">
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <BackgroundScene />
          </Canvas>
          {/* Noise overlay to give it a premium feel */}
          <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>
      )}
      {children}
    </>
  );
}
