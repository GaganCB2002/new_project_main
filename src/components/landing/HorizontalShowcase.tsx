"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "./MicroInteractions";
import { ImageSlice } from "@/components/ui/ImageSlice";

gsap.registerPlugin(ScrollTrigger);

const showcaseItems = [
  {
    title: "Focus Mode",
    desc: "A completely distraction-free environment for deep work. Automatically mutes notifications and tracks your flow state.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "AI Automation",
    desc: "Let our intelligence handle the busywork. Reschedule meetings, draft emails, and plan your week autonomously.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Data Visualization",
    desc: "Beautiful, interactive charts that help you understand where your time goes. Identify patterns and improve.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Secure & Private",
    desc: "Your data is encrypted end-to-end. We cannot read your schedule, your habits, or your goals. True privacy.",
    image: "https://images.unsplash.com/photo-1510511459019-5d0194594a1e?auto=format&fit=crop&q=80&w=1200",
  },
];

export function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    // We calculate how far we need to move based on the container's scroll width minus the viewport width
    const getScrollAmount = () => -(container.scrollWidth - window.innerWidth);

    const tween = gsap.to(container, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${container.scrollWidth}`,
        pin: true,

        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="h-screen bg-black overflow-hidden flex flex-col justify-center relative">
      <div className="absolute top-20 left-12 z-20">
        <SectionLabel text="Showcase" />
        <h2 className="text-5xl font-bold mt-4 tracking-tighter text-white">
          Beyond the <span className="text-white/50">surface.</span>
        </h2>
      </div>

      <div ref={containerRef} className="flex gap-12 px-12 mt-32 w-max h-[60vh]">
        {showcaseItems.map((item, index) => (
          <div 
            key={index} 
            className="w-[80vw] md:w-[60vw] h-full relative group rounded-[40px] overflow-hidden border border-white/10 shrink-0"
          >
            <ImageSlice
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            <div className="absolute bottom-12 left-12 right-12">
              <h3 className="text-4xl font-bold text-white mb-4 tracking-tighter transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                {item.title}
              </h3>
              <p className="text-white/60 text-lg max-w-xl font-light transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100 ease-out">
                {item.desc}
              </p>
            </div>
            
            {/* Corner numbering */}
            <div className="absolute top-8 right-8 text-white/20 font-mono text-4xl font-bold">
              0{index + 1}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
