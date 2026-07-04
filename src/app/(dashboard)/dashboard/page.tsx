"use client";

import { Progress } from "@/components/ui/progress";
import { CheckCircle2, TrendingUp, Flame } from "lucide-react";
import { useAlarm } from "@/components/providers/AlarmProvider";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Scroll3DWrapper } from "@/components/ui/Scroll3DWrapper";
import { motion, type Variants } from "framer-motion";
import { GlassPanel } from "@/components/landing/MicroInteractions";

const data = [
  { name: "Mon", score: 85 },
  { name: "Tue", score: 88 },
  { name: "Wed", score: 92 },
  { name: "Thu", score: 90 },
  { name: "Fri", score: 95 },
  { name: "Sat", score: 75 },
  { name: "Sun", score: 80 },
];

const schedule = [
  { time: "10:00 AM", title: "Team Standup", type: "Meeting" },
  { time: "11:30 AM", title: "Review PRs", type: "Deep Work" },
  { time: "01:00 PM", title: "Lunch Break", type: "Break" },
  { time: "02:00 PM", title: "Architecture Sync", type: "Meeting" },
];


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  },
};

export default function DashboardPage() {
  const { missedCount } = useAlarm();

  return (
    <Scroll3DWrapper depth={40}>
      <motion.div 
        className="space-y-8 py-8 px-4 sm:px-8 max-w-7xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div variants={itemVariants} className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-semibold tracking-tighter text-white">Good Morning, John</h1>
            <p className="text-lg text-white/50 mt-2 font-light">Here is your daily productivity summary.</p>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            <span className="text-sm font-medium text-white tracking-wider uppercase">Score: <span className="font-bold text-emerald-400 ml-1">92/100</span></span>
          </div>
        </motion.div>

        {missedCount > 0 && (
          <motion.div variants={itemVariants} className="p-4 border border-red-500/30 bg-red-500/10 rounded-2xl flex items-center gap-4 backdrop-blur-md">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse shrink-0" />
            <div>
              <p className="text-sm font-medium text-red-200">
                {missedCount >= 3
                  ? "Alarm active — you have ignored multiple task alerts."
                  : `${missedCount} unacknowledged task alert${missedCount > 1 ? "s" : ""}.`}
              </p>
            </div>
          </motion.div>
        )}

        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} whileHover={{ y: -5 }}>
            <GlassPanel className="p-6 h-full transition-colors hover:border-white/20">
              <div className="flex flex-row items-center justify-between mb-6">
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">Tasks Completed</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
              </div>
              <div className="text-4xl font-bold text-white tracking-tighter">12<span className="text-xl text-white/30 font-light">/15</span></div>
              <Progress value={80} className="h-2 mt-4 bg-white/10 [&>div]:bg-emerald-400" />
              <p className="text-xs text-emerald-400/80 mt-3 font-medium">80% completion rate today</p>
            </GlassPanel>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ y: -5 }}>
            <GlassPanel className="p-6 h-full transition-colors hover:border-white/20">
              <div className="flex flex-row items-center justify-between mb-6">
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">Focus Hours</span>
                <TrendingUp className="w-5 h-5 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
              </div>
              <div className="text-4xl font-bold text-white tracking-tighter">4.5<span className="text-xl text-white/30 font-light">h</span></div>
              <Progress value={65} className="h-2 mt-4 bg-white/10 [&>div]:bg-blue-400" />
              <p className="text-xs text-blue-400/80 mt-3 font-medium">+1.2h vs yesterday</p>
            </GlassPanel>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ y: -5 }}>
            <GlassPanel className="p-6 h-full transition-colors hover:border-white/20">
              <div className="flex flex-row items-center justify-between mb-6">
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">Habit Streak</span>
                <Flame className="w-5 h-5 text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]" />
              </div>
              <div className="text-4xl font-bold text-white tracking-tighter">14 <span className="text-xl text-white/30 font-light">Days</span></div>
              <div className="flex gap-2 mt-4">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className={`h-2 flex-1 rounded-full ${i < 5 ? "bg-orange-400 shadow-[0_0_5px_rgba(251,146,60,0.5)]" : "bg-white/10"}`} />
                ))}
              </div>
              <p className="text-xs text-orange-400/80 mt-3 font-medium">Keep it going</p>
            </GlassPanel>
          </motion.div>
        </motion.div>

        <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={itemVariants}>
            <GlassPanel className="p-6 h-full transition-colors hover:border-white/20">
              <div className="mb-6">
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">Productivity Trend</span>
              </div>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line type="monotone" dataKey="score" stroke="#ffffff" strokeWidth={3} dot={{ fill: '#000', stroke: '#fff', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: '#fff' }} />
                    <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "rgba(255,255,255,0.4)" }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "rgba(255,255,255,0.4)" }} dx={-8} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.8)", backdropFilter: "blur(10px)", color: "#fff" }} 
                      itemStyle={{ color: '#fff' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </GlassPanel>
          </motion.div>

          <motion.div variants={itemVariants}>
            <GlassPanel className="p-6 h-full transition-colors hover:border-white/20">
              <div className="flex flex-row items-center justify-between mb-6">
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">Up Next</span>
                <button className="text-xs font-semibold text-white/60 hover:text-white uppercase tracking-wider">View All</button>
              </div>
              <div className="space-y-3">
                {schedule.map((item, i) => (
                  <div key={i} className="flex items-center gap-5 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 group">
                    <div className="w-12 h-12 rounded-xl bg-black/40 flex items-center justify-center text-xs font-bold text-white/70 group-hover:text-white group-hover:shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all">
                      {item.time.split(" ")[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-semibold text-white truncate">{item.title}</p>
                      <p className="text-sm text-white/40 font-light">{item.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </motion.div>
        </motion.div>
      </motion.div>
    </Scroll3DWrapper>
  );
}
