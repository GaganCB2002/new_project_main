"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { BrainCircuit, CheckCircle2, Clock, Flame, TrendingUp, Lightbulb, Target, Zap, Laptop } from "lucide-react";
import { Scroll3DWrapper } from "@/components/ui/Scroll3DWrapper";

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

export default function AnalyticsClient({ systemLogs }: { systemLogs: any[] }) {
  const [selectedRange, setSelectedRange] = useState("This Month");

  const currentScore = 87;
  const previousScore = 72;
  const change = ((currentScore - previousScore) / previousScore * 100).toFixed(1);

  // Summarize system logs by app
  const appUsage = systemLogs.reduce((acc, log) => {
    if (!acc[log.appName]) acc[log.appName] = 0;
    acc[log.appName] += log.durationMs;
    return acc;
  }, {});

  const totalTrackedSeconds = Object.values(appUsage).reduce((a: any, b: any) => a + b, 0) as number / 1000;

  const stats = [
    { label: "Tasks Completed", value: "142", icon: CheckCircle2, sub: "This period", color: "text-emerald-500", progress: 78 },
    { label: "Tracked PC Time", value: `${Math.round(totalTrackedSeconds / 60)}m`, icon: Laptop, sub: "Via Background Agent", color: "text-blue-500", progress: 100 },
    { label: "Habits Streak", value: "14 days", icon: Flame, sub: "Best: 21 days", color: "text-orange-500", progress: 100 },
    { label: "Current Streak", value: "7 days", icon: Zap, sub: "All tasks completed", color: "text-purple-500", progress: 70 },
  ];

  return (
    <Scroll3DWrapper depth={60}>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics & Insights</h1>
          <p className="text-sm text-muted-foreground mt-1">Deep dive into your productivity patterns.</p>
        </div>
        <div className="flex gap-2">
          {dateRanges.map((range) => (
            <Button 
              key={range} 
              variant={selectedRange === range ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedRange(range)}
              className="text-xs"
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i}>
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-card shadow-sm border border-border/50 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </CardContent>
              {stat.progress && (
                <div className="px-5 pb-5">
                  <Progress value={stat.progress} className="h-1.5" />
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {Object.keys(appUsage).length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-lg">System App Usage (Live)</h3>
          </CardHeader>
          <CardContent className="p-5">
            <div className="space-y-4">
              {Object.entries(appUsage).sort((a: any, b: any) => b[1] - a[1]).map(([app, ms]: any) => (
                <div key={app} className="flex justify-between items-center text-sm">
                  <span className="font-medium">{app}</span>
                  <span className="text-muted-foreground">{Math.round(ms / 1000)}s</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* RECHARTS AND REST OF THE UI REMAINS HERE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <h3 className="font-semibold text-lg">Focus Score Trend</h3>
              <p className="text-sm text-muted-foreground">Your daily focus score over time.</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+{change}%</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={productivityTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={10} className="text-xs text-muted-foreground" />
                  <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs text-muted-foreground" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', backgroundColor: 'var(--card)' }}
                    itemStyle={{ color: 'var(--foreground)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="var(--primary)" 
                    strokeWidth={3} 
                    dot={false}
                    activeDot={{ r: 6, fill: "var(--primary)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </Scroll3DWrapper>
  );
}
