"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { SectionLabel, GlassPanel } from "./MicroInteractions";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => Math.floor(current).toString() + suffix);
  
  useEffect(() => {
    if (inView) {
      spring.set(value);
    }
  }, [inView, spring, value]);
  
  return <motion.span ref={ref}>{display}</motion.span>;
}

const stats = [
  { label: "Hours Saved Weekly", value: 12, suffix: "+" },
  { label: "Active Users", value: 500, suffix: "k" },
  { label: "Tasks Automated", value: 4, suffix: "M" },
];

export function StatsSection() {
  return (
    <section className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto text-center">
        <SectionLabel text="Impact" />
        <h2 className="text-4xl sm:text-5xl font-bold mt-6 tracking-tighter text-white mb-20">
          Quantifiable <span className="text-white/50">results.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8, type: "spring" }}
            >
              <GlassPanel className="p-12 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-6xl font-bold text-white tracking-tighter mb-4">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/50 uppercase tracking-widest text-sm font-medium">
                  {stat.label}
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
