"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vec2 uv = vUv;
    
    float wave1 = sin(uv.x * 4.0 + uTime * 0.3) * 0.3;
    float wave2 = sin(uv.x * 6.0 + uTime * 0.2 + 1.5) * 0.2;
    float wave3 = cos(uv.x * 3.0 - uTime * 0.25) * 0.25;
    
    float offset = uv.y - 0.3 + wave1 + wave2 + wave3;
    float intensity = 1.0 - smoothstep(0.0, 0.5, abs(offset));
    intensity *= smoothstep(0.0, 0.15, uv.y);
    
    float colorShift = sin(uTime * 0.1 + uv.x * 2.0) * 0.2;
    
    vec3 color1 = vec3(0.25, 0.35, 0.65);
    vec3 color2 = vec3(0.15, 0.25, 0.55);
    vec3 color3 = vec3(0.45, 0.30, 0.60);
    
    vec3 color = mix(color1, color2, smoothstep(-0.2, 0.2, offset + colorShift));
    color = mix(color, color3, smoothstep(0.1, 0.4, offset + colorShift));
    
    float fadeTop = 1.0 - smoothstep(0.3, 1.0, uv.y);
    float fadeBottom = smoothstep(0.0, 0.15, uv.y);
    float fadeEdge = 1.0 - smoothstep(0.7, 1.0, abs(uv.x - 0.5) * 2.0);
    
    float alpha = intensity * fadeTop * fadeBottom * fadeEdge * 0.35;
    
    gl_FragColor = vec4(color, alpha);
  }
`;

export function Aurora() {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <mesh ref={meshRef} position={[0, 1, -5]} scale={[8, 3, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
