"use client";

import { useRef, useState, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { heroInteraction } from "./hero-interaction";

interface GlassVideoPanelProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  isLeft: boolean;
  progressRef: React.RefObject<number>;
}

function createProceduralTexture(): {
  texture: THREE.CanvasTexture;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext("2d")!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return { texture, canvas, ctx };
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  time: number,
  isLeft: boolean,
  isActive: boolean
) {
  const w = canvas.width;
  const h = canvas.height;
  const hueBase = isLeft ? 220 : 180;

  const gradient = ctx.createLinearGradient(
    0,
    0,
    w * (0.5 + 0.5 * Math.sin(time * 0.3)),
    h * (0.5 + 0.5 * Math.cos(time * 0.4))
  );

  if (isActive) {
    gradient.addColorStop(
      0,
      `hsl(${hueBase + 30 * Math.sin(time * 0.2)}, 70%, ${55 + 20 * Math.sin(time * 0.3)}%)`
    );
    gradient.addColorStop(
      0.5,
      `hsl(${hueBase + 60 + 20 * Math.cos(time * 0.25)}, 60%, ${45 + 15 * Math.sin(time * 0.2)}%)`
    );
    gradient.addColorStop(
      1,
      `hsl(${hueBase - 20 + 25 * Math.sin(time * 0.35)}, 65%, ${50 + 20 * Math.cos(time * 0.3)}%)`
    );
  } else {
    gradient.addColorStop(0, `hsl(${hueBase}, 30%, ${45}%)`);
    gradient.addColorStop(0.5, `hsl(${hueBase + 30}, 25%, ${40}%)`);
    gradient.addColorStop(1, `hsl(${hueBase - 10}, 28%, ${43}%)`);
  }

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  if (isActive) {
    for (let i = 0; i < 5; i++) {
      const cx =
        w * (0.1 + 0.8 * ((i / 5 + 0.1 * Math.sin(time * 0.5 + i * 1.3)) % 1));
      const cy =
        h *
        (0.2 +
          0.6 * (((i % 3) / 3 + 0.1 * Math.cos(time * 0.4 + i * 2)) % 1));
      const r = 40 + 20 * Math.sin(time * 0.6 + i * 1.5);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(
        0,
        `hsla(${hueBase + 30}, 80%, 85%, ${0.25 + 0.1 * Math.sin(time + i)})`
      );
      g.addColorStop(1, `hsla(${hueBase + 30}, 80%, 85%, 0)`);
      ctx.fillStyle = g;
      ctx.fill();
    }
  }
}

export function GlassVideoPanel({
  position,
  rotation = [0, 0, 0],
  width = 3.2,
  height = 2,
  isLeft,
  progressRef,
}: GlassVideoPanelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { pointer } = useThree();
  const videoData = useRef(createProceduralTexture());
  const smoothTilt = useRef({ x: 0, y: 0, scale: 1, zOffset: 0, glow: 0 });
  const tiltTarget = useRef({ x: 0, y: 0, scale: 1, zOffset: 0, glow: 0 });
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const handlePointerOver = useCallback(() => {
    setHovered(true);
    heroInteraction.isHoveringVideo = true;
  }, []);
  const handlePointerOut = useCallback(() => {
    setHovered(false);
    heroInteraction.isHoveringVideo = false;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scrollP = progressRef.current;

    const isScrollActive = scrollP > 0.01;

    if (hovered && !isScrollActive) {
      tiltTarget.current.x = pointer.x * 0.15;
      tiltTarget.current.y = pointer.y * 0.15;
      tiltTarget.current.scale = 1.1;
      tiltTarget.current.zOffset = 0.8;
      tiltTarget.current.glow = 1;
      drawFrame(
        videoData.current.ctx,
        videoData.current.canvas,
        t,
        isLeft,
        true
      );
    } else {
      const idleRotX = Math.sin(t * 0.3 + (isLeft ? 0 : Math.PI * 0.5)) * 0.02;
      const idleRotY = Math.sin(t * 0.25 + (isLeft ? Math.PI * 0.3 : 0)) * 0.03;
      const idleFloat = Math.sin(t * 0.4 + (isLeft ? 0 : Math.PI)) * 0.06;
      const idleZ = Math.sin(t * 0.2 + (isLeft ? 0 : 1)) * 0.04;

      tiltTarget.current.x = idleRotY;
      tiltTarget.current.y = idleRotX + idleFloat * 0.3;
      tiltTarget.current.scale = 1;
      tiltTarget.current.zOffset = idleZ;
      tiltTarget.current.glow = 0;

      if (!isScrollActive && Math.floor(t * 2) % 3 === 0) {
        drawFrame(
          videoData.current.ctx,
          videoData.current.canvas,
          t,
          isLeft,
          false
        );
      }
    }

    const spring = 0.06;
    for (const key of ["x", "y", "scale", "zOffset", "glow"] as const) {
      smoothTilt.current[key] +=
        (tiltTarget.current[key] - smoothTilt.current[key]) * spring;
    }

    videoData.current.texture.needsUpdate = true;

    if (glowMatRef.current) {
      glowMatRef.current.opacity = smoothTilt.current.glow * 0.15;
    }

    if (groupRef.current) {
      const scrollBack = isScrollActive
        ? scrollP * 2.5
        : 0;
      const scrollSway = isScrollActive
        ? scrollP * (isLeft ? -0.4 : 0.4)
        : 0;

      groupRef.current.position.x =
        position[0] + smoothTilt.current.x * 0.5 + scrollSway;
      groupRef.current.position.y = position[1] + smoothTilt.current.y * 0.5;
      groupRef.current.position.z =
        position[2] - scrollBack + smoothTilt.current.zOffset;
      groupRef.current.rotation.x = rotation[0] + smoothTilt.current.y;
      groupRef.current.rotation.y = rotation[1] + smoothTilt.current.x;
      groupRef.current.scale.setScalar(smoothTilt.current.scale);
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <RoundedBox
        args={[width, height, 0.06]}
        radius={0.05}
        smoothness={4}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <MeshTransmissionMaterial
          transmission={0.92}
          roughness={0.05}
          thickness={1.5}
          ior={1.5}
          chromaticAberration={0.04}
          backside={false}
          samples={4}
          resolution={128}
          clearcoat={0.4}
          clearcoatRoughness={0.15}
          envMapIntensity={1.2}
          metalness={0.1}
        />
      </RoundedBox>

      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[width * 0.88, height * 0.88]} />
        <meshStandardMaterial
          map={videoData.current.texture}
          toneMapped={false}
          transparent
          opacity={0.92}
          roughness={0.1}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[width * 0.88, height * 0.88]} />
        <meshBasicMaterial
          ref={glowMatRef}
          color="white"
          transparent
          opacity={0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
