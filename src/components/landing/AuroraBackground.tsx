"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      t += 0.003;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const layers = [
        { color: "142, 92, 231", speed: 0.5, amp: 0.12, spread: 0.3 },
        { color: "0, 212, 170", speed: 0.7, amp: 0.08, spread: 0.25 },
        { color: "108, 92, 231", speed: 0.4, amp: 0.15, spread: 0.35 },
      ];

      layers.forEach((layer) => {
        for (let x = 0; x < w; x += 2) {
          const y = h / 2
            + Math.sin(x * 0.008 + t * layer.speed) * h * layer.amp
            + Math.sin(x * 0.015 + t * layer.speed * 1.3) * h * layer.amp * 0.5
            + Math.sin(x * 0.003 + t * layer.speed * 0.7) * h * layer.amp * 0.7;

          const alpha = 0.05 + Math.sin(x * layer.spread + t * layer.speed * 0.5) * 0.04;
          ctx.fillStyle = `rgba(${layer.color}, ${Math.max(0, alpha)})`;
          ctx.fillRect(x, y + h * 0.1, 3, h * 0.6);
        }
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-50" />
      <motion.div
        className="absolute -inset-40"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 20% 25%, oklch(0.55 0.24 280 / 0.08), transparent 70%), radial-gradient(ellipse 40% 50% at 80% 75%, oklch(0.62 0.22 200 / 0.06), transparent 70%), radial-gradient(ellipse 30% 30% at 50% 50%, oklch(0.55 0.24 280 / 0.04), transparent 60%)",
        }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"], scale: [1, 1.05, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/5 left-1/4 w-96 h-96 rounded-full blur-[200px]"
        style={{ background: "oklch(0.55 0.24 280 / 0.06)" }}
        animate={{ x: [0, 80, -50, 0], y: [0, -60, 40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/5 w-[35rem] h-[35rem] rounded-full blur-[250px]"
        style={{ background: "oklch(0.62 0.22 200 / 0.05)" }}
        animate={{ x: [0, -50, 60, 0], y: [0, 50, -40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
      <motion.div
        className="absolute top-2/3 right-1/3 w-80 h-80 rounded-full blur-[180px]"
        style={{ background: "oklch(0.6 0.2 330 / 0.04)" }}
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            top: `${15 + i * 14}%`,
            left: `${10 + i * 16}%`,
            background: "oklch(0.72 0.22 280 / 0.15)",
            boxShadow: "0 0 6px oklch(0.72 0.22 280 / 0.2)",
          }}
          animate={{
            y: [0, -20 - i * 5, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 4 + i * 1.5,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
