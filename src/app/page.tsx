"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import {
  Layers, Bell, Shield, ArrowRight, Check, Sparkles, Zap, Orbit,
  MessageSquare, BarChart3
} from "lucide-react";
import { motion } from "framer-motion";

const HeroSection = dynamic(() => import("@/components/hero/HeroSection").then(m => ({ default: m.HeroSection })), { ssr: false });
const Navbar = dynamic(() => import("@/components/landing/Navbar"), { ssr: false });

import {
  MagneticButton, TiltCard, GlassPanel, SectionLabel,
} from "@/components/landing/MicroInteractions";
import { SectionReveal } from "@/components/landing/SectionTransitions";
import { SliceScrollWrapper } from "@/components/ui/SliceScrollWrapper";
import { LiveDemo } from "@/components/landing/LiveDemo";
import { CardStack } from "@/components/landing/CardStack";
import { TextHover } from "@/components/ui/TextHover";
import { ImageSlice } from "@/components/ui/ImageSlice";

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

const pricingFeatures = [
  "Daily planning that works",
  "Focus statistics",
  "Smart reminders",
  "Connect 2 calendars",
  "Export your data",
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden bg-background">
      <Navbar />

      <HeroSection />

      {/* FEATURES GRID */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <SectionLabel text="Features" />
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 tracking-tight">
              <TextHover>Everything you need to stay on track</TextHover>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto leading-relaxed">
              A clean set of tools that work together. Nothing more, nothing less.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="p-6 rounded-xl border border-border/20 bg-card hover:bg-card/80 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-medium">
                      {f.tag}
                    </span>
                    <h3 className="font-semibold text-base mt-1 mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEEP FEATURES (STACKING) */}
      <section className="bg-background border-t border-border/5">
        <CardStack>
            {/* Feature 1: Chat */}
            <div className="w-full bg-card border border-border/50 rounded-[40px] p-12 md:p-20 shadow-2xl flex flex-col md:flex-row items-center gap-12 md:gap-20">
              <div className="flex-1 space-y-5">
                <SectionLabel text="Chat" />
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  <TextHover>Talk to your schedule</TextHover>
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-lg">
                  Ask what is on your plate, reschedule meetings, or get a plan for the day.
                  Everything happens through a simple conversation.
                </p>
                <ul className="space-y-3 pt-2">
                  {["Natural conversation, no commands to memorize", "Sees your tasks, habits, and calendar", "Adjusts your plan as things change"].map(t => (
                    <li key={t} className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 w-full max-w-lg"
              >
                <LiveDemo />
              </motion.div>
            </div>

            {/* Feature 4: Privacy */}
            <div className="w-full bg-card border border-border/50 rounded-[40px] p-12 md:p-20 shadow-2xl flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20">
              <div className="flex-1 space-y-5">
                <SectionLabel text="Monitoring" />
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  <TextHover>Helpful nudges, not alarms</TextHover>
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-lg">
                  If you fall behind, a gentle reminder appears. If you are on a roll, it stays out of your way.
                  No bells, no buzzers, no flashing alerts.
                </p>
                <ul className="space-y-3 pt-2">
                  {["Background checks every few minutes", "Quiet notifications, never intrusive", "Learns your rhythm over time"].map(t => (
                    <li key={t} className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 w-full max-w-lg"
              >
                <TiltCard>
                  <GlassPanel className="p-2 aspect-[4/3] flex items-center justify-center relative overflow-hidden">
                    <ImageSlice
                      src="https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800"
                      alt="Organic Lifestyle and Monitoring"
                      className="w-full h-full rounded-md"
                    />
                  </GlassPanel>
                </TiltCard>
              </motion.div>
            </div>

            {/* Feature 3: Smart Planning */}
            <div className="w-full bg-card border border-border/50 rounded-[40px] p-12 md:p-20 shadow-2xl flex flex-col md:flex-row items-center gap-12 md:gap-20">
              <div className="flex-1 space-y-5">
                <SectionLabel text="Analytics" />
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  <TextHover>Know your patterns</TextHover>
                </h2>
                <p className="text-muted-foreground leading-relaxed max-w-lg">
                  See which habits stick, where your time goes, and how your productivity trends
                  over weeks and months.
                </p>
                <ul className="space-y-3 pt-2">
                  {["Completion rates over time", "Focus hours and patterns", "Streak tracking for habits"].map(t => (
                    <li key={t} className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary shrink-0" />{t}</li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 w-full max-w-lg"
              >
                <TiltCard>
                  <GlassPanel className="p-2 aspect-[4/3] flex items-center justify-center relative overflow-hidden">
                    <ImageSlice
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
                      alt="Deep Analytics Data"
                      className="w-full h-full rounded-md"
                    />
                  </GlassPanel>
                </TiltCard>
              </motion.div>
            </div>
        </CardStack>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 border-t border-border/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <SectionLabel text="How It Works" />
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 tracking-tight">
              <TextHover>Set it up once. That is it.</TextHover>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg leading-relaxed">
              Four steps and you are done. No weekly maintenance required.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="relative p-6 rounded-xl border border-border/20 bg-card/20 hover:bg-card/40 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-4xl font-bold text-muted/15 leading-none">{step.num}</span>
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-base mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6 bg-muted/20 border-t border-border/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel text="Pricing" />
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 tracking-tight">
              <TextHover>Free to start. Fair to keep.</TextHover>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto leading-relaxed">
              No credit card. No time limit. Just use it.
            </p>
          </div>
          <div className="max-w-sm mx-auto">
            <TiltCard>
              <GlassPanel className="p-8 transition-colors hover:border-primary/40">
                <div className="mb-6">
                  <span className="text-5xl font-bold tracking-tight text-foreground">₹0</span>
                  <span className="text-muted-foreground ml-1.5 text-sm">/mo</span>
                </div>
                <h3 className="font-semibold mb-1 text-lg">Free</h3>
                <p className="text-sm text-muted-foreground mb-8">All the basics, no limits.</p>
                <ul className="space-y-3.5 mb-8">
                  {pricingFeatures.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <MagneticButton>
                    <Button className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 text-sm font-medium h-11">
                      Start for free
                    </Button>
                  </MagneticButton>
                </Link>
              </GlassPanel>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight">
            Give it a try.
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed">
            No signup games. No spam. Just a tool that works.
          </p>
          <Link href="/register">
            <MagneticButton>
              <Button
                size="lg"
                className="h-12 px-10 rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 text-base font-medium"
              >
                Try it for free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </MagneticButton>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/5 py-16 px-6 bg-muted/10" role="contentinfo">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <img src="/logo.svg" alt="LifeOS" className="h-6 w-auto" />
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
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-border/10 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} LifeOS. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
