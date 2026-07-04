"use client";

import { InfiniteMarquee } from "./InfiniteMarquee";
import { TiltCard, GlassPanel, SectionLabel } from "./MicroInteractions";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Product Designer",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content: "LifeOS completely changed how I organize my day. The automatic scheduling feels like magic. I've gained back at least 10 hours a week.",
  },
  {
    name: "Michael Chen",
    role: "Engineering Manager",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    content: "The focus mode is unparalleled. No other tool seamlessly integrates with my calendar and mutes notifications when I'm in deep work.",
  },
  {
    name: "Emily Rodriguez",
    role: "Freelance Consultant",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    content: "Finally, a productivity tool that looks beautiful. The glassmorphism and smooth animations make me want to use it every single day.",
  },
  {
    name: "David Kim",
    role: "Startup Founder",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    content: "Privacy was my biggest concern. Knowing everything is end-to-end encrypted while still providing AI suggestions is exactly what I needed.",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-6 text-center mb-24">
        <SectionLabel text="Testimonials" />
        <h2 className="text-4xl sm:text-5xl font-bold mt-6 tracking-tighter text-white">
          Loved by <span className="text-white/50">creators.</span>
        </h2>
      </div>

      <div className="relative">
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        
        <InfiniteMarquee baseVelocity={1} direction="left" className="gap-6 py-12">
          {testimonials.map((t, i) => (
            <div key={i} className="mx-3 w-[400px]">
              <TiltCard>
                <GlassPanel className="p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-white/80 font-light leading-relaxed mb-8 text-lg">
                      "{t.content}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full bg-white/10" />
                    <div>
                      <h4 className="text-white font-medium">{t.name}</h4>
                      <p className="text-white/40 text-sm font-light">{t.role}</p>
                    </div>
                  </div>
                </GlassPanel>
              </TiltCard>
            </div>
          ))}
        </InfiniteMarquee>

        <InfiniteMarquee baseVelocity={1.2} direction="right" className="gap-6 mt-6">
          {testimonials.map((t, i) => (
            <div key={`reverse-${i}`} className="mx-3 w-[400px]">
              <TiltCard>
                <GlassPanel className="p-8 h-full flex flex-col justify-between opacity-50 hover:opacity-100 transition-opacity duration-500">
                  <div>
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-white/80 font-light leading-relaxed mb-8 text-lg">
                      "{t.content}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full bg-white/10" />
                    <div>
                      <h4 className="text-white font-medium">{t.name}</h4>
                      <p className="text-white/40 text-sm font-light">{t.role}</p>
                    </div>
                  </div>
                </GlassPanel>
              </TiltCard>
            </div>
          ))}
        </InfiniteMarquee>
      </div>
    </section>
  );
}
