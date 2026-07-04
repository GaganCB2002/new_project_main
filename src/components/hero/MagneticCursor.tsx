"use client";

import { useEffect, useRef } from "react";
import { heroInteraction } from "./hero-interaction";

export function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let pos = { x: -100, y: -100 };
    let smooth = { x: -100, y: -100 };

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };

    const animate = () => {
      smooth.x += (pos.x - smooth.x) * 0.15;
      smooth.y += (pos.y - smooth.y) * 0.15;

      cursor.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0) translate(-50%, -50%)`;

      if (heroInteraction.isHoveringVideo) {
        cursor.style.opacity = "1";
        cursor.style.width = "80px";
        cursor.style.height = "80px";
      } else {
        cursor.style.opacity = "0";
        cursor.style.width = "0px";
        cursor.style.height = "0px";
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("pointermove", onMove);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-primary/40 bg-primary/8 backdrop-blur-[2px] flex items-center justify-center overflow-hidden"
      style={{
        transition: "width 0.3s ease, height 0.3s ease, border-color 0.3s",
      }}
    >
      <span className="text-[11px] font-medium text-primary uppercase tracking-[0.15em] leading-none select-none">
        Play
      </span>
      <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
