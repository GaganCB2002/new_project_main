"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

const paperClip = {
  initial: { clipPath: "polygon(0% 100%, 100% 100%, 100% 0%)" },
  whileInView: { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
};

const foldClip = {
  initial: { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 100%)" },
  whileInView: { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
};

const zoomIn = {
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
};

const slideUpBlur = {
  initial: { opacity: 0, y: 60, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const perspectiveSlide = {
  initial: { opacity: 0, y: 40, rotateX: 12, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
};

const waveReveal = {
  initial: { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
  whileInView: { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
};

const transitions = {
  paper: paperClip,
  fold: foldClip,
  zoom: zoomIn,
  blur: slideUpBlur,
  perspective: perspectiveSlide,
  wave: waveReveal,
} as const;

type TransitionType = keyof typeof transitions;

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  type = "paper",
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  type?: TransitionType;
  once?: boolean;
}) {
  const anim = transitions[type];
  return (
    <motion.div
      initial={anim.initial}
      whileInView={anim.whileInView}
      viewport={{ once, margin: "-100px" }}
      transition={{ duration: 1.1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
