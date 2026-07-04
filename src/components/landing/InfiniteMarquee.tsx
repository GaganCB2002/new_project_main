"use client";

import { useRef, useEffect } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform, useScroll, useVelocity } from "framer-motion";
const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface InfiniteMarqueeProps {
  children: React.ReactNode;
  baseVelocity?: number;
  direction?: "left" | "right";
  className?: string;
}

export function InfiniteMarquee({
  children,
  baseVelocity = 5,
  direction = "left",
  className = "",
}: InfiniteMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(direction === "left" ? -1 : 1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    
    // Reverse direction if scrolling up
    if (velocityFactor.get() < 0) {
      directionFactor.current = direction === "left" ? 1 : -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = direction === "left" ? -1 : 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`overflow-hidden flex whitespace-nowrap m-0 ${className}`}>
      <motion.div className="flex whitespace-nowrap flex-nowrap" style={{ x }}>
        {children}
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
}

// polyfill useSpring since it wasn't imported directly above to avoid clutter
import { useSpring } from "framer-motion";
