"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import {
  Layers, TrendingUp, Bell, Shield, ArrowRight, Check, ChevronDown, Sparkles, Zap, Orbit,
} from "lucide-react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), { ssr: false });
const AuroraBackground = dynamic(() => import("@/components/landing/AuroraBackground"), { ssr: false });
const Navbar = dynamic(() => import("@/components/landing/Navbar"), { ssr: false });
const VideoCard = dynamic(() => import("@/components/landing/VideoCard"), { ssr: false });

import {
  MagneticButton, TiltCard, GlassPanel, SectionLabel,
} from "@/components/landing/MicroInteractions";
import { CharacterReveal, WordReveal, GradientText } from "@/components/landing/TextReveal";
import { SectionReveal } from "@/components/landing/SectionTransitions";

const features = [
  { icon: Layers, title: "Your calendar, sorted", desc: "Tell it what matters. It figures out the rest.", tag: "Core", color: "from-primary/20 to-primary/5" },
  { icon: TrendingUp, title: "See where time goes", desc: "Charts that show you what actually happened.", tag: "Insights", color: "from-accent/20 to-accent/5" },
  { icon: Bell, title: "Reminders that wait", desc: "In the zone? It stays quiet until you are free.", tag: "Smart", color: "from-amber-500/15 to-amber-500/5" },
  { icon: Shield, title: "Your data stays yours", desc: "Encrypted end-to-end. We never look at it.", tag: "Security", color: "from-emerald-500/15 to-emerald-500/5" },
];

const steps = [
  { num: "01", title: "Hook it up", desc: "Connect your calendar and tools. Takes two minutes.", icon: Zap },
  { num: "02", title: "Set your style", desc: "Tell it your hours and preferences. It learns the rest.", icon: Orbit },
  { num: "03", title: "Get out of the way", desc: "Your day plans itself. Changes shift automatically.", icon: Sparkles },
  { num: "04", title: "Check in weekly", desc: "A Monday recap that shows what worked.", icon: Layers },
];

const pricingFeatures = ["Daily planning that works", "See your focus stats", "Smart reminders", "Connect 2 calendars", "Export your data"];

export default function LandingPage() {
  const [progressValue, setProgressValue] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setProgressValue(v));

  const doorL = useTransform(scrollYProgress, [0, 0.55], [0, -90]);
  const doorR = useTransform(scrollYProgress, [0, 0.55], [0, 90]);
  const doorLT = useTransform(doorL, (v) => `perspective(1500px) rotateY(${v}deg)`);
  const doorRT = useTransform(doorR, (v) => `perspective(1500px) rotateY(${v}deg)`);
  const doorOpacity = useTransform(scrollYProgress, [0, 0.2, 0.7], [1, 0.9, 0]);
  const ctaY = useTransform(scrollYProgress, [0, 0.4], [0, -150]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <>
      <AuroraBackground />
      <div className="relative z-10 min-h-screen text-foreground overflow-x-hidden selection:bg-primary/30">
        <Navbar />

        {/* ── HERO ── */}
        <div ref={heroRef} className="relative" style={{ height: "200vh" }}>
          <div className="sticky top-0 h-screen overflow-hidden">
            <motion.div className="absolute inset-0 z-0" style={{ scale: heroScale }}>
              <HeroScene className="w-full h-full" progress={progressValue} />
              <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background pointer-events-none" />
            </motion.div>

            <motion.div className="absolute inset-0 z-10" style={{ opacity: doorOpacity }}>
              <motion.div
                className="absolute top-0 left-0 w-1/2 h-full flex items-center justify-center"
                style={{ transform: doorLT, transformOrigin: "left center", backfaceVisibility: "hidden" }}
              >
                <div className="w-full max-w-xl px-8 md:px-16 text-right">
                  <motion.div
                    initial={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <CharacterReveal
                      text="Your day."
                      className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.03] block"
                      delay={0.3}
                      as="h1"
                    />
                    <CharacterReveal
                      text="On rails."
                      className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.03] block"
                      delay={0.6}
                      as="span"
                    />
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-0 right-0 w-1/2 h-full flex items-center justify-center"
                style={{ transform: doorRT, transformOrigin: "right center", backfaceVisibility: "hidden" }}
              >
                <div className="w-full max-w-xl px-8 md:px-16">
                  <motion.div className="space-y-6">
                    <CharacterReveal
                      text="Just works."
                      className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.03] block"
                      delay={0.9}
                      as="h1"
                    />
                    <motion.p
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-sm"
                    >
                      No more planning your day by hand.
                      <br />
                      Just show up and do the work.
                    </motion.p>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute bottom-0 left-0 right-0 z-20 flex flex-col items-center gap-8 pb-16"
              style={{ y: ctaY, opacity: doorOpacity }}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <MagneticButton>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        className="h-12 px-8 rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 shadow-2xl shadow-primary/30 text-base font-medium relative overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          Try it free
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <motion.span
                          className="absolute inset-0 bg-white/15"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                      </Button>
                    </motion.div>
                  </MagneticButton>
                </Link>
                <Link href="#features">
                  <MagneticButton>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-12 px-8 rounded-xl border-border/50 text-muted-foreground hover:text-foreground hover:bg-muted/20 text-base font-medium backdrop-blur-sm"
                      >
                        See Features
                      </Button>
                    </motion.div>
                  </MagneticButton>
                </Link>
              </div>
              <motion.div
                className="flex flex-col items-center gap-1 text-muted-foreground/30"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-[9px] tracking-[0.3em] uppercase font-medium">Scroll</span>
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ── VIDEO SHOWCASE ── */}
        <SectionReveal type="fold">
          <section className="relative z-10 py-32 px-6 border-y border-border/20 overflow-hidden bg-muted/10">
            <div className="max-w-6xl mx-auto relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-14 text-center"
              >
                <SectionLabel text="Watch" />
                <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3 tracking-tight">
                  See how it <GradientText text="works" />.
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto leading-relaxed text-sm">
                  A quick look at what the app does.
                </p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                <VideoCard
                  src="/video/Cinematic_Product_Launch_Video.mp4"
                  title="Product Overview"
                  desc="See the main features in action."
                />
                <VideoCard
                  src="/video/Master_Prompt_Build_an_Enterp.mp4"
                  title="Deep Dive"
                  desc="How to get the most out of your workflow."
                />
              </div>
            </div>
          </section>
        </SectionReveal>

        {/* ── FEATURES ── */}
        <SectionReveal type="perspective">
          <section id="features" className="relative z-10 py-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-16"
              >
                <SectionLabel text="Features" />
                <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3 tracking-tight">
                  What it <GradientText text="does" /> for you.
                </h2>
                <p className="text-muted-foreground max-w-lg leading-relaxed text-sm">
                  Just the stuff you actually need. Nothing extra.
                </p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {features.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="group relative p-7 rounded-2xl border border-border/30 bg-card/40 hover:bg-card/60 transition-all duration-400 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/25"
                  >
                    <TiltCard>
                      <div className="flex items-start gap-5">
                        <div className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                          <f.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-base">{f.title}</h3>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted/70 text-muted-foreground font-medium">{f.tag}</span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </SectionReveal>

        {/* ── HOW IT WORKS ── */}
        <SectionReveal type="wave">
          <section id="how-it-works" className="relative z-10 py-32 px-6 border-y border-border/20 overflow-hidden bg-muted/5">
            <div className="max-w-7xl mx-auto relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-16"
              >
                <SectionLabel text="How It Works" />
                <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3 tracking-tight">
                  Set it up <GradientText text="once" />. That is it.
                </h2>
                <p className="text-muted-foreground max-w-lg leading-relaxed text-sm">
                  Four steps and you are done. No weekly maintenance required.
                </p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.num}
                      initial={{ opacity: 0, y: 40, rotateX: 10 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.14, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="relative p-6 rounded-2xl border border-border/20 bg-card/20 hover:bg-card/40 hover:border-primary/30 transition-all duration-500"
                      whileHover={{ y: -6 }}
                    >
                      <TiltCard>
                        <div className="flex items-center gap-3 mb-5">
                          <motion.span
                            className="text-4xl font-bold text-muted/15 leading-none"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.14 + 0.2, duration: 0.4 }}
                          >
                            {step.num}
                          </motion.span>
                          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                        <h3 className="font-semibold text-base mb-2">{step.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        </SectionReveal>

        {/* ── PRICING ── */}
        <SectionReveal type="zoom">
          <section id="pricing" className="relative z-10 py-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-lg mx-auto text-center mb-14"
              >
                <SectionLabel text="Pricing" />
                <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3 tracking-tight">
                  Free to start. <GradientText text="Fair" /> to keep.
                </h2>
                <p className="text-muted-foreground leading-relaxed text-sm">No credit card. No time limit. Just use it.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30, rotateY: -8 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="max-w-sm mx-auto"
              >
                <TiltCard>
                  <GlassPanel className="p-8 transition-all duration-400 hover:shadow-2xl hover:shadow-primary/15 hover:border-primary/40 group">
                    <div className="mb-6">
                      <span className="text-5xl font-bold tracking-tight text-foreground">$0</span>
                      <span className="text-muted-foreground ml-1.5 text-sm">/mo</span>
                    </div>
                    <h3 className="font-semibold mb-1 text-lg">Free</h3>
                    <p className="text-sm text-muted-foreground mb-8">All the basics, no limits.</p>
                    <ul className="space-y-3.5 mb-8">
                      {pricingFeatures.map((item) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35 }}
                          className="flex items-center gap-3 text-sm"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <Link href="/register">
                      <MagneticButton>
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                          <Button className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 shadow-xl shadow-primary/25 text-sm font-medium h-11 relative overflow-hidden group">
                            <span className="relative z-10">Start for free</span>
                            <motion.span
                              className="absolute inset-0 bg-white/15"
                              initial={{ x: "-100%" }}
                              whileHover={{ x: "100%" }}
                              transition={{ duration: 0.5 }}
                            />
                          </Button>
                        </motion.div>
                      </MagneticButton>
                    </Link>
                  </GlassPanel>
                </TiltCard>
              </motion.div>
            </div>
          </section>
        </SectionReveal>

        {/* ── CTA ── */}
        <SectionReveal type="blur">
          <section className="relative z-10 py-32 px-6 border-y border-border/20 overflow-hidden bg-muted/10">
            <div className="max-w-3xl mx-auto text-center relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
                  Give it a <GradientText text="shot" />.
                </h2>
                <p className="text-muted-foreground mb-10 max-w-md mx-auto leading-relaxed text-sm">
                  No signup games. No spam. Just a tool that works.
                </p>
                <Link href="/register">
                  <MagneticButton>
                    <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}>
                      <Button
                        size="lg"
                        className="h-12 px-10 rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 shadow-2xl shadow-primary/30 text-base font-medium relative overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          Try it for free
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <motion.span
                          className="absolute inset-0 bg-white/15"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                      </Button>
                    </motion.div>
                  </MagneticButton>
                </Link>
              </motion.div>
            </div>
          </section>
        </SectionReveal>

        {/* ── FOOTER ── */}
        <footer className="relative z-10 border-t border-border/20 py-16 px-6 bg-muted/5" role="contentinfo">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-xs transition-transform group-hover:scale-110">
                  L
                </div>
                <span className="font-semibold text-sm">LifeOS</span>
              </Link>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                A simple tool that helps you get through the day.
              </p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog"] },
              { title: "Company", links: ["About", "Blog", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Cookies"] },
            ].map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-5">{group.title}</h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-border/20 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} LifeOS. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
}
