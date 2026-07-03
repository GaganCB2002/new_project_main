"use client";

import { useRef, Suspense, useState, useCallback, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Environment, ContactShadows, Float, useScroll, MeshWobbleMaterial, Sphere, MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField({ count = 1200, progress = 0 }: { count?: number; progress?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { width, height } = useThree((s) => ({ width: s.size.width, height: s.size.height }));
  const [geometry] = useState(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color("#6C5CE7"), new THREE.Color("#00D4AA"), new THREE.Color("#FF6B9D")];
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 10;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      sizes[i] = 0.005 + Math.random() * 0.04;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  });

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (0.008 + progress * 0.12);
    ref.current.rotation.x += delta * progress * 0.03;
    const mat = ref.current.material as THREE.PointsMaterial;
    mat.opacity = 0.5 - progress * 0.35;
    mat.size = 0.02 - progress * 0.008;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.02} vertexColors transparent opacity={0.5} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function GeometricCore({ mouse, progress }: { mouse: { x: number; y: number }; progress: number }) {
  const group = useRef<THREE.Group>(null);
  const torus = useRef<THREE.Mesh>(null);
  const ico = useRef<THREE.Mesh>(null);
  const dode = useRef<THREE.Mesh>(null);
  const sphere = useRef<THREE.Mesh>(null);
  const torusSmall = useRef<THREE.Mesh>(null);
  const rot = useRef({ x: 0, y: 0 });

  useFrame((_, delta) => {
    if (!group.current || !torus.current || !ico.current || !dode.current || !sphere.current || !torusSmall.current) return;
    rot.current.x += (mouse.y * 0.5 - rot.current.x) * delta * 2.5;
    rot.current.y += (mouse.x * 0.5 - rot.current.y) * delta * 2.5;

    torus.current.rotation.x += delta * (0.25 + progress * 1.2) + rot.current.x * 0.008;
    torus.current.rotation.y += delta * (0.3 + progress * 1.4) + rot.current.y * 0.008;

    ico.current.rotation.x -= delta * (0.18 + progress * 0.7);
    ico.current.rotation.z += delta * (0.12 + progress * 0.6);
    ico.current.rotation.y += rot.current.y * 0.005;

    dode.current.rotation.x += delta * (0.1 + progress * 0.4) + rot.current.x * 0.004;
    dode.current.rotation.z += delta * (0.08 + progress * 0.3);

    sphere.current.rotation.x += delta * 0.05;
    sphere.current.rotation.y += delta * 0.08;

    torusSmall.current.rotation.x += delta * (0.3 + progress * 0.8);
    torusSmall.current.rotation.y += delta * (0.4 + progress * 1);

    const s = Math.max(1.6 - progress * 1.4, 0.05);
    group.current.scale.setScalar(s);
    group.current.position.y = -progress * 3.5;
  });

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.8}>
        <mesh ref={torus} scale={1.8}>
          <torusKnotGeometry args={[1, 0.32, 220, 28]} />
          <MeshDistortMaterial
            color="#6C5CE7"
            emissive="#5A3FCC"
            emissiveIntensity={0.4 + progress * 1}
            roughness={0.05}
            metalness={0.98}
            clearcoat={0.4}
            clearcoatRoughness={0.15}
            distort={0.25 + progress * 0.4}
            speed={4 + progress * 6}
          />
        </mesh>
      </Float>

      <mesh ref={ico} scale={0.6} position={[2.8, 0.8, -1]}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshWobbleMaterial
          color="#00D4AA"
          emissive="#00D4AA"
          emissiveIntensity={0.3 + progress * 0.6}
          roughness={0.1}
          metalness={0.85}
          factor={0.3 + progress * 0.3}
          speed={3 + progress * 4}
        />
      </mesh>

      <mesh ref={dode} scale={0.45} position={[-2.4, -0.6, -1.2]}>
        <dodecahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#FF6B9D"
          emissive="#FF6B9D"
          emissiveIntensity={0.2 + progress * 0.5}
          roughness={0.1}
          metalness={0.9}
          distort={0.2 + progress * 0.2}
          speed={2 + progress * 3}
        />
      </mesh>

      <mesh ref={sphere} scale={0.2} position={[0.8, -1.2, 1.5]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color="#FFD93D"
          emissive="#FFD93D"
          emissiveIntensity={0.3}
          roughness={0}
          metalness={1}
          transparent
          opacity={0.9}
        />
      </mesh>

      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh ref={torusSmall} scale={0.5} position={[-1.5, 1.4, 0.6]}>
          <torusGeometry args={[1, 0.15, 32, 64]} />
          <meshPhysicalMaterial
            color="#6C5CE7"
            emissive="#6C5CE7"
            emissiveIntensity={0.2}
            roughness={0}
            metalness={0.9}
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingRings({ progress }: { progress: number }) {
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  const r3 = useRef<THREE.Mesh>(null);
  const r4 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    [r1, r2, r3, r4].forEach((r, i) => {
      if (!r.current) return;
      r.current.rotation.x += delta * (0.12 + i * 0.04 + progress * 0.25);
      r.current.rotation.z += delta * (0.06 + i * 0.02 + progress * 0.18);
      r.current.position.y = -progress * (1.8 + i * 0.4);
    });
  });

  return (
    <>
      <mesh ref={r1} position={[0, 2.2, -1.5]}>
        <ringGeometry args={[3.2, 3.4, 100]} />
        <meshBasicMaterial color="#6C5CE7" transparent opacity={0.07} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={r2} position={[0, -0.8, -2.2]}>
        <ringGeometry args={[2.6, 2.75, 80]} />
        <meshBasicMaterial color="#00D4AA" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={r3} position={[1.2, 0.5, -3]} >
        <ringGeometry args={[2.0, 2.1, 60]} />
        <meshBasicMaterial color="#FF6B9D" transparent opacity={0.04} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={r4} position={[-0.8, 1.6, -2.8]}>
        <ringGeometry args={[1.4, 1.5, 48]} />
        <meshBasicMaterial color="#FFD93D" transparent opacity={0.03} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

function GridFloor({ progress }: { progress: number }) {
  const ref = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.position.y = -2 - progress * 4;
    if (matRef.current) {
      matRef.current.opacity = 0.08 - progress * 0.06;
    }
  });
  return (
    <group ref={ref}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[20, 20, 40, 40]} />
        <meshBasicMaterial ref={matRef} color="#6C5CE7" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

function AmbientGlow({ progress }: { progress: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const s = 3 + Math.sin(Date.now() * 0.0005) * 0.3;
    ref.current.scale.setScalar(s);
    ref.current.position.y = -progress * 2;
  });
  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color="#6C5CE7" transparent opacity={0.04} />
    </mesh>
  );
}

function Scene({ mouse, progress }: { mouse: { x: number; y: number }; progress: number }) {
  return (
    <>
      <color attach="background" args={["#07080c"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      <directionalLight position={[-5, -4, 3]} intensity={1.2} color="#6C5CE7" />
      <pointLight position={[0, 4, 3]} intensity={1} color="#6C5CE7" distance={15} decay={1.5} />
      <pointLight position={[-4, -2, 2]} intensity={0.6} color="#FF6B9D" distance={12} decay={1.5} />
      <pointLight position={[3, 2, -3]} intensity={0.5} color="#00D4AA" distance={10} decay={1.5} />
      <Environment preset="night" />
      <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={14} blur={3} far={6} />
      <GeometricCore mouse={mouse} progress={progress} />
      <FloatingRings progress={progress} />
      <ParticleField progress={progress} />
      <GridFloor progress={progress} />
      <AmbientGlow progress={progress} />
    </>
  );
}

export default function HeroScene({ className = "", progress = 0 }: { className?: string; progress?: number }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    setMouse({ x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 });
  }, []);
  return (
    <div className={`relative ${className}`} onPointerMove={handleMove}>
      <Canvas camera={{ position: [0, 0, 7.5], fov: 35 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}>
        <Suspense fallback={null}>
          <Scene mouse={mouse} progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
