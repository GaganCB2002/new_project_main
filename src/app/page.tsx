"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import {
  Layers, Bell, Shield, ArrowRight, Check, Sparkles, Zap, Orbit,
  MessageSquare, BarChart3, Star
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const HeroSection = dynamic(() => import("@/components/hero/HeroSection").then(m => ({ default: m.HeroSection })), { ssr: false });
const Navbar = dynamic(() => import("@/components/landing/Navbar"), { ssr: false });

import {
  MagneticButton, TiltCard, GlassPanel, SectionLabel,
} from "@/components/landing/MicroInteractions";
import { LiveDemo } from "@/components/landing/LiveDemo";
import { CardStack } from "@/components/landing/CardStack";
import { TextHover } from "@/components/ui/TextHover";
import { ImageSlice } from "@/components/ui/ImageSlice";
import { InfiniteMarquee } from "@/components/landing/InfiniteMarquee";
import { VideoShowcase } from "@/components/landing/VideoShowcase";
import { HorizontalShowcase } from "@/components/landing/HorizontalShowcase";
import { Timeline } from "@/components/landing/Timeline";
import { StatsSection } from "@/components/landing/StatsSection";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
const features = [
  {
    icon: Bell,
    title: "Smart reminders",
    desc: "Knows when you are busy and waits until you are free.",
    tag: "Reminders",
  },
  {
    icon: MessageSquare,
    title: "Ask anything",
    desc: "Chat with your schedule. Reschedule, reprioritize, or just check in.",
    tag: "Chat",
  },
  {
    icon: BarChart3,
    title: "Weekly insights",
    desc: "A clear picture of where your time went and what worked.",
    tag: "Analytics",
  },
  {
    icon: Shield,
    title: "Private by design",
    desc: "Your data stays yours. Encrypted end-to-end.",
    tag: "Privacy",
  },
];

const steps = [
  { num: "01", title: "Connect", desc: "Link your calendar and tools. Takes two minutes.", icon: Zap },
  { num: "02", title: "Set preferences", desc: "Tell it your hours and what matters most.", icon: Orbit },
  { num: "03", title: "Let it plan", desc: "Your day builds itself. Changes shift automatically.", icon: Sparkles },
  { num: "04", title: "Review weekly", desc: "A Monday recap showing what worked and what didn't.", icon: Layers },
];

export default function LandingPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden bg-transparent selection:bg-white selection:text-black">
      <Navbar />

      <HeroSection />

      {/* INFINITE MARQUEE SECTION */}
      <section className="py-12 border-y border-white/5 bg-black/40 backdrop-blur-md">
        <InfiniteMarquee baseVelocity={2} direction="left" className="gap-8 py-4">
          {[
            "AI Scheduling", "Intelligent Reminders", "Data Privacy",
            "Focus Mode", "Weekly Analytics", "Smart Goals", "Seamless Sync"
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-4 mx-8">
              <Star className="w-5 h-5 text-white/50" />
              <span className="text-2xl font-light text-white/70 uppercase tracking-widest">{text}</span>
            </div>
          ))}
        </InfiniteMarquee>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-32 px-6 relative z-10" ref={containerRef}>
        <motion.div style={{ y: yParallax }} className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <SectionLabel text="Features" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-6 tracking-tighter">
              <TextHover>Stay strictly on track.</TextHover>
            </h2>
            <p className="text-muted-foreground mt-6 max-w-xl mx-auto text-lg leading-relaxed font-light">
              A clean set of tools that work harmoniously together. Nothing more, nothing less.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <TiltCard key={f.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                  >
                    <GlassPanel className="p-8 h-full">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium mb-3 block">
                        {f.tag}
                      </span>
                      <h3 className="font-semibold text-xl mb-3">{f.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed font-light">{f.desc}</p>
                    </GlassPanel>
                  </motion.div>
                </TiltCard>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* DEEP FEATURES (STACKING) */}
      <section className="bg-transparent py-24">
        <CardStack>
            {/* Feature 1: Chat */}
            <div className="w-full bg-black/60 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12 md:p-24 shadow-[0_0_100px_rgba(255,255,255,0.05)] flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 space-y-8">
                <SectionLabel text="Chat" />
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1]">
                  Talk to your <br /><span className="text-white/50">schedule.</span>
                </h2>
                <p className="text-white/60 text-lg leading-relaxed max-w-lg font-light">
                  Ask what is on your plate, reschedule meetings, or get a plan for the day.
                  Everything happens through a simple conversation.
                </p>
                <ul className="space-y-4 pt-4">
                  {["Natural conversation, no commands to memorize", "Sees your tasks, habits, and calendar", "Adjusts your plan as things change"].map(t => (
                    <li key={t} className="flex items-center gap-4 text-white/80 font-light">
                      <div className="p-1 rounded-full bg-white/10"><Check className="w-4 h-4 text-white" /></div>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, type: "spring" }}
                className="flex-1 w-full max-w-lg"
              >
                <LiveDemo />
              </motion.div>
            </div>

            {/* Feature 2: Monitoring */}
            <div className="w-full bg-black/60 backdrop-blur-2xl border border-white/10 rounded-[40px] p-12 md:p-24 shadow-[0_0_100px_rgba(255,255,255,0.05)] flex flex-col md:flex-row-reverse items-center gap-16">
              <div className="flex-1 space-y-8">
                <SectionLabel text="Monitoring" />
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1]">
                  Helpful nudges, <br /><span className="text-white/50">not alarms.</span>
                </h2>
                <p className="text-white/60 text-lg leading-relaxed max-w-lg font-light">
                  If you fall behind, a gentle reminder appears. If you are on a roll, it stays out of your way.
                  No bells, no buzzers, no flashing alerts.
                </p>
                <ul className="space-y-4 pt-4">
                  {["Background checks every few minutes", "Quiet notifications, never intrusive", "Learns your rhythm over time"].map(t => (
                    <li key={t} className="flex items-center gap-4 text-white/80 font-light">
                      <div className="p-1 rounded-full bg-white/10"><Check className="w-4 h-4 text-white" /></div>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1 w-full max-w-lg"
              >
                <TiltCard>
                  <GlassPanel className="p-2 aspect-[4/3] flex items-center justify-center relative overflow-hidden group rounded-3xl">
                    <ImageSlice
                      src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800"
                      alt="Organic Lifestyle"
                      className="w-full h-full rounded-2xl group-hover:scale-105 transition-transform duration-700"
                    />
                  </GlassPanel>
                </TiltCard>
              </motion.div>
            </div>
        </CardStack>
      </section>

      <VideoShowcase />
      <HorizontalShowcase />

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <SectionLabel text="How It Works" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-6 tracking-tighter">
              <TextHover>Set it up once.</TextHover>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  className="relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all backdrop-blur-sm group"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-5xl font-bold text-white/10 leading-none group-hover:text-white/20 transition-colors">{step.num}</span>
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{step.title}</h3>
                  <p className="text-white/50 leading-relaxed font-light">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Timeline />
      <StatsSection />
      <Testimonials />
      <FAQ />

      {/* SECOND MARQUEE */}
      <section className="py-12 border-y border-white/5 bg-black/40 backdrop-blur-md">
        <InfiniteMarquee baseVelocity={2.5} direction="right" className="gap-8 py-4">
          {[
             "Built for Focus", "No Distractions", "End-to-End Encrypted",
             "Beautiful Design", "Seamless Integration", "Aesthetic Precision"
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-4 mx-8">
              <Orbit className="w-5 h-5 text-white/50" />
              <span className="text-2xl font-light text-white/70 uppercase tracking-widest">{text}</span>
            </div>
          ))}
        </InfiniteMarquee>
      </section>

      {/* PRICING & CTA */}
      <section id="pricing" className="py-40 px-6 relative overflow-hidden">
        {/* Dynamic Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <SectionLabel text="Pricing" />
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mt-6 tracking-tighter mb-8">
            Start completely <br /><span className="text-white/50 font-light italic">free.</span>
          </h2>
          <p className="text-white/60 text-xl max-w-xl mx-auto leading-relaxed font-light mb-12">
            Experience the future of productivity without limits. Upgrade only when you need enterprise features.
          </p>
          
          <Link href="/register">
            <MagneticButton>
              <Button
                size="lg"
                className="h-16 px-12 rounded-full bg-white text-black hover:bg-white/90 hover:scale-105 transition-all text-lg font-semibold shadow-[0_0_60px_rgba(255,255,255,0.2)]"
              >
                Join the Beta
                <ArrowRight className="w-6 h-6 ml-3" />
              </Button>
            </MagneticButton>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-24 px-6 bg-black relative z-10" role="contentinfo">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <span className="text-2xl font-bold tracking-tighter text-white">LifeOS</span>
            </Link>
            <p className="text-white/40 leading-relaxed max-w-sm font-light">
              Designing the future of personal operating systems. Handcrafted for the few who care.
            </p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "Changelog", "Integrations"] },
            { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
            { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
          ].map((group) => (
            <div key={group.title}>
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30 mb-6">{group.title}</h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors font-light">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30 font-light">
          <p>&copy; {new Date().getFullYear()} LifeOS. All rights reserved.</p>
          <div className="flex gap-4">
             <span>Designed with precision</span>
             <span className="text-white/50">•</span>
             <span>Next.js & Three.js</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
