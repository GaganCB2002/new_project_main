"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { BrainCircuit, CheckCircle2, Clock, Flame, TrendingUp, TrendingDown, Lightbulb, Target, Zap } from "lucide-react";

const dateRanges = ["This Week", "This Month", "This Year"];

const productivityTrend = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  score: 60 + Math.floor(Math.random() * 35) + Math.floor(Math.sin(i * 0.3) * 10),
}));

const taskData = [
  { name: "High", value: 12, color: "#ef4444" },
  { name: "Medium", value: 18, color: "#f97316" },
  { name: "Low", value: 8, color: "#3b82f6" },
];

const habitsData = [
  { name: "Completed", value: 82, color: "#22c55e" },
  { name: "Missed", value: 18, color: "#f43f5e" },
];

const focusTimeData = [
  { day: "Mon", hours: 4.5 },
  { day: "Tue", hours: 5.2 },
  { day: "Wed", hours: 3.8 },
  { day: "Thu", hours: 6.1 },
  { day: "Fri", hours: 4.2 },
  { day: "Sat", hours: 2.5 },
  { day: "Sun", hours: 3.0 },
];

const insights = [
  {
    icon: TrendingUp,
    title: "Peak Performance Window",
    body: "Your productivity peaks between 9:00 AM - 11:30 AM. Schedule your most challenging tasks during this window.",
    color: "text-emerald-500",
  },
  {
    icon: Lightbulb,
    title: "Habit Building Tip",
    body: "You're 3 days away from cementing your 'Morning Workout' habit. Consistency is key — don't break the chain!",
    color: "text-amber-500",
  },
  {
    icon: Target,
    title: "Focus Score",
    body: "Your average deep work session is 52 minutes. Try extending by 10 minutes for a 25% productivity gain.",
    color: "text-blue-500",
  },
];

export default function AnalyticsPage() {
  const [selectedRange, setSelectedRange] = useState("This Month");

  const currentScore = 87;
  const previousScore = 72;
  const change = ((currentScore - previousScore) / previousScore * 100).toFixed(1);

  const stats = [
    { label: "Tasks Completed", value: "142", icon: CheckCircle2, sub: "This period", color: "text-emerald-500", progress: 78 },
    { label: "Focus Hours", value: "84.5h", icon: Clock, sub: "+12.3h vs last period", color: "text-blue-500", progress: 65 },
    { label: "Habits Streak", value: "14 days", icon: Flame, sub: "Best streak: 21 days", color: "text-orange-500", progress: 100 },
    { label: "Current Streak", value: "7 days", icon: Zap, sub: "All tasks completed", color: "text-purple-500", progress: 70 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your productivity trends and insights.</p>
        </div>
        <div className="flex space-x-2">
          {dateRanges.map((range) => (
            <Button
              key={range}
              variant={selectedRange === range ? "default" : "outline"}
              size="sm"
              className={`rounded-xl ${selectedRange === range ? "shadow-lg shadow-primary/25" : "glass"}`}
              onClick={() => setSelectedRange(range)}
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      <div className="glass rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-[-30%] right-[-10%] w-[40%] h-[60%] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <BrainCircuit className="w-7 h-7 text-primary" />
              <span className="text-lg font-semibold text-muted-foreground">AI Productivity Score</span>
            </div>
            <div className="text-6xl font-extrabold tracking-tight">{currentScore}</div>
            <div className="flex items-center space-x-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-500 font-semibold">+{change}%</span>
              <span className="text-muted-foreground">vs last period</span>
            </div>
          </div>
          <div className="relative w-40 h-40">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="8" className="text-black/10 dark:text-white/10" />
              <circle
                cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 54}`}
                strokeDashoffset={`${2 * Math.PI * 54 * (1 - currentScore / 100)}`}
                className="text-primary transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-extrabold">{currentScore}</div>
                <div className="text-xs text-muted-foreground">/100</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="glass border-none shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                <Progress value={stat.progress} className="h-1.5 mt-3 bg-black/10 dark:bg-white/10" indicatorClassName="bg-primary" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass border-none shadow-xl">
          <CardHeader>
            <CardTitle>Productivity Trend (30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={productivityTrend} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                  <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2.5} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
                  <CartesianGrid stroke="#ccc" strokeDasharray="5 5" vertical={false} opacity={0.15} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'currentColor', opacity: 0.4 }} dy={10} interval={4} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'currentColor', opacity: 0.4 }} dx={-10} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ borderRadius: '1rem', border: 'none', backgroundColor: 'rgba(0,0,0,0.8)', color: 'white', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    itemStyle={{ color: 'white' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="glass border-none shadow-xl">
            <CardHeader>
              <CardTitle>Tasks by Priority</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={taskData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
                      {taskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                    <CartesianGrid stroke="#ccc" strokeDasharray="5 5" vertical={false} opacity={0.15} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'currentColor', opacity: 0.5 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'currentColor', opacity: 0.5 }} dx={-10} />
                    <Tooltip
                      contentStyle={{ borderRadius: '1rem', border: 'none', backgroundColor: 'rgba(0,0,0,0.8)', color: 'white' }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-none shadow-xl">
            <CardHeader>
              <CardTitle>Weekly Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">Last Week</div>
                  <div className="text-2xl font-bold">72</div>
                </div>
                <div className="flex flex-col items-center">
                  <TrendingUp className="w-6 h-6 text-emerald-500" />
                  <span className="text-emerald-500 font-bold text-lg">+20.8%</span>
                  <span className="text-xs text-muted-foreground">improvement</span>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-1">This Week</div>
                  <div className="text-2xl font-bold">{currentScore}</div>
                </div>
              </div>
              <div className="mt-4 h-2 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full" style={{ width: `${currentScore}%` }} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="glass border-none shadow-xl">
        <CardHeader>
          <CardTitle>AI Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.15 }}
                className="p-5 rounded-2xl bg-background/50 hover:bg-background/80 transition-colors"
              >
                <insight.icon className={`w-8 h-8 ${insight.color} mb-3`} />
                <h4 className="font-semibold text-sm mb-1">{insight.title}</h4>
                <p className="text-sm text-muted-foreground">{insight.body}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
