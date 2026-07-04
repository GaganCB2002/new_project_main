"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { BackgroundVideoLoop } from "./BackgroundVideoLoop";
import { MagneticCursor } from "./MagneticCursor";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftOverlayRef = useRef<HTMLDivElement>(null);
  const rightOverlayRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sparkleRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const leftOverlay = leftOverlayRef.current;
    const rightOverlay = rightOverlayRef.current;
    const leftText = leftTextRef.current;
    const rightText = rightTextRef.current;
    const scrollHint = scrollHintRef.current;
    const content = contentRef.current;
    const glow = glowRef.current;
    const sparkle = sparkleRef.current;

    if (!section || !leftDoor || !rightDoor || !content || !glow || !sparkle || !leftOverlay || !rightOverlay || !leftText || !rightText || !scrollHint) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });

      tl.to(content, { opacity: 0, duration: 0.25 }, 0);

      tl.to(leftDoor, { xPercent: -100, duration: 0.7, ease: "power3.inOut" }, 0.2);
      tl.to(rightDoor, { xPercent: 100, duration: 0.7, ease: "power3.inOut" }, 0.2);

      tl.to(leftOverlay, { opacity: 1, duration: 0.4, ease: "power2.inOut" }, 0.2);
      tl.to(rightOverlay, { opacity: 1, duration: 0.4, ease: "power2.inOut" }, 0.2);

      tl.to(leftText, { opacity: 0, x: -30, duration: 0.3, ease: "power2.in" }, 0.15);
      tl.to(rightText, { opacity: 0, x: 30, duration: 0.3, ease: "power2.in" }, 0.15);
      tl.to(scrollHint, { opacity: 0, duration: 0.15 }, 0.1);

      tl.to(glow, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }, 0.35);
      tl.to(sparkle, { opacity: 1, duration: 0.2 }, 0.3);
      tl.to(glow, { opacity: 0, scale: 2, duration: 0.5, ease: "power2.in" }, 0.65);
      tl.to(sparkle, { opacity: 0, duration: 0.3 }, 0.6);

      tl.to(section, { opacity: 0, duration: 0.4, ease: "power2.in" }, 0.9);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0">
        <BackgroundVideoLoop />
      </div>

      <div
        ref={contentRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6"
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08]">
          <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Your day.
            <br />
            On rails.
          </span>
        </h1>
        <p className="text-muted-foreground text-lg sm:text-xl mt-6 max-w-xl leading-relaxed">
          Plan less, do more. LifeOS organizes your day so you can focus on what
          matters.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link href="/register">
            <Button
              size="lg"
              className="h-12 px-8 rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 text-base font-medium"
            >
              Try it free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="#features">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 rounded-xl text-base font-medium"
            >
              See Features
            </Button>
          </Link>
        </div>
      </div>

      <div
        ref={leftDoorRef}
        className="absolute top-0 left-0 w-1/2 h-full z-20 bg-gradient-to-r from-background/85 to-background/40 backdrop-blur-sm border-r border-border/5 overflow-hidden"
        style={{ willChange: "transform" }}
      >
        <div
          ref={leftOverlayRef}
          className="absolute inset-0 opacity-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-blue-500/15"
        />
        <div
          ref={leftTextRef}
          className="absolute inset-0 flex items-center justify-end pr-12 md:pr-20"
        >
          <div className="text-right">
            <p className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide text-foreground/40">
              Welcome
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide text-foreground/30 -mt-1">
              to
            </p>
          </div>
        </div>
      </div>

      <div
        ref={rightDoorRef}
        className="absolute top-0 right-0 w-1/2 h-full z-20 bg-gradient-to-l from-background/85 to-background/40 backdrop-blur-sm border-l border-border/5 overflow-hidden"
        style={{ willChange: "transform" }}
      >
        <div
          ref={rightOverlayRef}
          className="absolute inset-0 opacity-0 bg-gradient-to-bl from-purple-500/20 via-indigo-500/10 to-cyan-500/15"
        />
        <div
          ref={rightTextRef}
          className="absolute inset-0 flex items-center justify-start pl-12 md:pl-20"
        >
          <div className="text-left">
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary/60 to-accent/60 bg-clip-text text-transparent">
              LifeOS
            </p>
            <p className="text-sm text-muted-foreground/40 mt-3 tracking-wider uppercase text-[10px]">
              Plan smarter
            </p>
          </div>
        </div>
      </div>

      <div
        ref={scrollHintRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-25 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/30 font-medium">
          Scroll to explore
        </span>
        <div className="w-5 h-8 rounded-full border border-muted-foreground/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/30 animate-bounce" />
        </div>
      </div>

      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-64 h-64 rounded-full opacity-0 scale-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.4) 0%, rgba(168,85,247,0.2) 30%, rgba(59,130,246,0.1) 50%, transparent 70%)",
          willChange: "transform, opacity",
        }}
      />

      <div
        ref={sparkleRef}
        className="absolute inset-0 z-30 pointer-events-none opacity-0"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              top: `${10 + Math.random() * 80}%`,
              left: `${10 + Math.random() * 80}%`,
              background: `hsl(${220 + i * 30}, 80%, 70%)`,
              boxShadow: `0 0 6px hsl(${220 + i * 30}, 80%, 70%)`,
              animation: `sparkle 1.5s ease-in-out infinite`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>

      <MagneticCursor />
    </section>
  );
}
