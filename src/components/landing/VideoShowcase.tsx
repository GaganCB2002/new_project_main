"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GlassPanel } from "./MicroInteractions";
import { Play } from "lucide-react";

export function VideoShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

  return (
    <section ref={containerRef} className="py-32 px-6 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div style={{ scale, opacity, y }} className="relative group rounded-[40px]">
          {/* Outer glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-accent/30 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-1000 rounded-[40px]" />
          
          <GlassPanel className="p-4 rounded-[40px] border border-white/10 relative overflow-hidden bg-black/40">
            <div className="relative aspect-video rounded-3xl overflow-hidden group/video">
              <video 
                src="/video/Cinematic_Product_Launch_Video.mp4" 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="w-full h-full object-cover transform transition-transform duration-1000 group-hover/video:scale-105 opacity-80 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity duration-500">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transform scale-75 group-hover/video:scale-100 transition-all duration-500 ease-out">
                  <Play className="w-8 h-8 text-white ml-2" />
                </div>
              </div>

              <div className="absolute bottom-10 left-10 text-left">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/80 text-sm font-medium uppercase tracking-widest inline-block mb-4"
                >
                  Cinematic Preview
                </motion.div>
                <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tighter">Experience <span className="text-white/50">Perfection.</span></h3>
              </div>
            </div>
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  );
}
