"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface CardStackProps {
  children: ReactNode[];
}

export function CardStack({ children }: CardStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative w-full">
      {children.map((child, index) => {
        // We create a parallax/scale effect for each card
        const targetScale = 1 - ( (children.length - index) * 0.05 );
        const range = [index * (1 / children.length), 1];
        
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const scale = useTransform(scrollYProgress, range, [1, targetScale]);
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, range, [1, 0.5]);

        return (
          <div key={index} className="sticky top-0 flex items-center justify-center h-screen w-full">
            <motion.div 
              style={{ scale, opacity, top: `calc(10vh + ${index * 20}px)` }} 
              className="w-full max-w-7xl mx-auto origin-top relative"
            >
              {child}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
