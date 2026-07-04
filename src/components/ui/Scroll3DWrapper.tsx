"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface Scroll3DWrapperProps {
  children: React.ReactNode;
  className?: string;
  depth?: number;
}

export function Scroll3DWrapper({ children, className = "", depth = 100 }: Scroll3DWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [25, 0, -25]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [-depth, 0, -depth]);

  return (
    <div ref={ref} style={{ perspective: "1200px" }} className={className}>
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          z,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
