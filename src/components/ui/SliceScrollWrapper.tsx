"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface SliceScrollWrapperProps {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right";
}

export function SliceScrollWrapper({ children, className = "", direction = "left" }: SliceScrollWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xOffset = direction === "left" ? -500 : 500;
  
  const x = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [xOffset, 0, 0, -xOffset]);
  const rotateY = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [direction === "left" ? 45 : -45, 0, 0, direction === "left" ? -45 : 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} style={{ perspective: "1500px", overflow: "hidden" }} className={className}>
      <motion.div
        style={{
          x,
          rotateY,
          opacity,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
