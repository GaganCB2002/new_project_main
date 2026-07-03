"use client";

import { useRef, useState, useCallback, createContext, useContext, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function MagneticButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25 });
  }, []);
  const handleLeave = useCallback(() => setPos({ x: 0, y: 0 }), []);
  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} className={className}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: "transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}>
      {children}
    </div>
  );
}

export function RippleButton({ children, className = "", ...props }: { children: ReactNode; className?: string; [key: string]: any }) {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const ref = useRef<HTMLButtonElement>(null);
  const idRef = useRef(0);

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const id = ++idRef.current;
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 800);
  }, []);

  return (
    <Button ref={ref} className={`relative overflow-hidden ${className}`} onClick={handleClick} {...props}>
      {children}
      {ripples.map((r) => (
        <span key={r.id}
          className="absolute pointer-events-none rounded-full bg-white/30 animate-ripple"
          style={{ left: r.x - 10, top: r.y - 10, width: 20, height: 20 }}
        />
      ))}
    </Button>
  );
}

export function GlowBorder({ children, className = "", color = "primary" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div className={`group relative ${className}`}>
      <div className={`absolute -inset-[1px] rounded-2xl bg-${color}/30 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100`} />
      <div className={`absolute -inset-[1px] rounded-2xl bg-${color}/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
      <div className="relative">{children}</div>
    </div>
  );
}

export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({ x: (y - 0.5) * -14, y: (x - 0.5) * 14 });
    setGlow({ x: x * 100, y: y * 100 });
  }, []);

  const handleLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  }, []);

  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}
      className={`relative ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.01, 1.01, 1.01)`,
        transition: "transform 0.12s ease-out",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, oklch(0.72 0.22 280 / 0.12), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

export function GlassPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border/30 bg-card/40 backdrop-blur-2xl shadow-xl shadow-black/5 ${className}`}>
      {children}
    </div>
  );
}

export function SectionLabel({ text }: { text: string }) {
  return (
    <motion.span
      className="text-[10px] font-semibold text-primary uppercase tracking-[0.18em]"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {text}
    </motion.span>
  );
}
