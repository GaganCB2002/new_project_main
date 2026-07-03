import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Sparkles, Target, Zap, ChevronRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px] pointer-events-none" />
      
      {/* Navbar */}
      <header className="h-20 px-8 flex items-center justify-between z-10 glass border-b-0 m-4 rounded-full">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            L
          </div>
          <span className="text-xl font-bold tracking-tight">LifeOS AI</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/login">
            <Button variant="ghost" className="rounded-full hover:bg-black/5 dark:hover:bg-white/5">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center z-10 mt-12 mb-24">
        <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">Your Ultimate Productivity Partner</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mb-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
          Master your life with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Intelligent Automation</span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          LifeOS AI learns your habits, plans your day, and manages your tasks automatically. Experience the first truly autonomous personal operating system.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
          <Link href="/register">
            <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
              Start Free Trial <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="#features">
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full glass hover:bg-white/5">
              See How It Works
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mt-32">
          {[
            {
              icon: BrainCircuit,
              title: "AI Daily Planner",
              desc: "Automatically schedules your tasks, habits, and breaks based on your peak productivity hours.",
            },
            {
              icon: Target,
              title: "Smart Habits",
              desc: "Tracks your consistency and provides AI coaching to help you build lasting routines.",
            },
            {
              icon: Zap,
              title: "Adaptive Reminders",
              desc: "Escalating notifications that ensure you never miss a deadline or forget a task again.",
            },
          ].map((feature, i) => (
            <div key={i} className="glass p-8 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
