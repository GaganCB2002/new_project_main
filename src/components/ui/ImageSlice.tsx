"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function ImageSlice({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 bg-primary/10 z-10 origin-top"
        initial={{ scaleY: 1 }}
        animate={inView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
      />
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        initial={{ scale: 1.15, filter: "blur(4px)" }}
        animate={
          inView
            ? { scale: 1, filter: "blur(0px)" }
            : { scale: 1.15, filter: "blur(4px)" }
        }
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
      />
    </div>
  );
}
