"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SectionLabel, GlassPanel } from "./MicroInteractions";
import { Zap, Workflow, Sparkles, TrendingUp } from "lucide-react";

const milestones = [
  {
    title: "Onboarding",
    desc: "Connect your calendar and set your working hours in seconds.",
    icon: Zap,
  },
  {
    title: "AI Analysis",
    desc: "Our intelligence engine understands your habits, goals, and team availability.",
    icon: Sparkles,
  },
  {
    title: "Automated Scheduling",
    desc: "Your days are built automatically to maximize deep work and minimize context switching.",
    icon: Workflow,
  },
  {
    title: "Continuous Improvement",
    desc: "Weekly reports show you where your time went and how to optimize next week.",
    icon: TrendingUp,
  },
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <section ref={containerRef} className="py-32 px-6 relative z-10 max-w-5xl mx-auto">
      <div className="text-center mb-24">
        <SectionLabel text="Timeline" />
        <h2 className="text-4xl sm:text-5xl font-bold mt-6 tracking-tighter text-white">
          The Journey to <span className="text-white/50">Flow.</span>
        </h2>
      </div>

      <div className="relative">
        {/* The SVG Line */}
        <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 2 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="1" y1="0" x2="1" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <motion.line 
              x1="1" y1="0" x2="1" y2="100" 
              stroke="url(#gradient)" 
              strokeWidth="2" 
              vectorEffect="non-scaling-stroke"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4338CA" />
                <stop offset="100%" stopColor="#14B8A6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Nodes */}
        <div className="space-y-24">
          {milestones.map((m, i) => {
            const Icon = m.icon;
            const isEven = i % 2 === 0;

            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring" }}
                className={`relative flex items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} pl-16 md:pl-0`}
              >
                {/* Node dot */}
                <div className="absolute left-[24px] md:left-1/2 w-6 h-6 rounded-full bg-black border-4 border-primary z-10 -translate-x-1/2 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />

                {/* Content */}
                <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                  <GlassPanel className="p-8 inline-block max-w-md w-full">
                    <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 mb-6 ${isEven ? 'md:ml-auto' : ''}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{m.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed">{m.desc}</p>
                  </GlassPanel>
                </div>

                {/* Empty space for alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
