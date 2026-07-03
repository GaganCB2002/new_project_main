"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BrainCircuit, CheckCircle2, Flame, Target, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", score: 85 },
  { name: "Tue", score: 88 },
  { name: "Wed", score: 92 },
  { name: "Thu", score: 90 },
  { name: "Fri", score: 95 },
  { name: "Sat", score: 75 },
  { name: "Sun", score: 80 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Good Morning, John</h1>
          <p className="text-muted-foreground mt-1">Here is your daily productivity summary.</p>
        </div>
        <div className="glass px-6 py-3 rounded-2xl flex items-center space-x-3 shadow-lg shadow-primary/10">
          <BrainCircuit className="w-6 h-6 text-primary" />
          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AI Productivity Score</div>
            <div className="text-2xl font-bold text-primary">92/100</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass border-none shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12/15</div>
            <p className="text-xs text-muted-foreground mt-1">
              80% completion rate today
            </p>
            <Progress value={80} className="h-2 mt-3 bg-black/10 dark:bg-white/10" indicatorClassName="bg-emerald-500" />
          </CardContent>
        </Card>
        
        <Card className="glass border-none shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Focus Hours</CardTitle>
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.5h</div>
            <p className="text-xs text-muted-foreground mt-1">
              +1.2h compared to yesterday
            </p>
            <Progress value={65} className="h-2 mt-3 bg-black/10 dark:bg-white/10" indicatorClassName="bg-blue-500" />
          </CardContent>
        </Card>

        <Card className="glass border-none shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Habit Streak</CardTitle>
            <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14 Days</div>
            <p className="text-xs text-muted-foreground mt-1">
              You're on fire! Keep it up.
            </p>
            <div className="flex space-x-1 mt-3">
              {[1,2,3,4,5,6,7].map((day, i) => (
                <div key={i} className={`h-2 flex-1 rounded-full ${i < 5 ? 'bg-orange-500' : 'bg-black/10 dark:bg-white/10'}`} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass border-none shadow-xl col-span-1">
          <CardHeader>
            <CardTitle>Productivity Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <CartesianGrid stroke="#ccc" strokeDasharray="5 5" vertical={false} opacity={0.2} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'currentColor', opacity: 0.5 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'currentColor', opacity: 0.5 }} dx={-10} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '1rem', border: 'none', backgroundColor: 'rgba(0,0,0,0.8)', color: 'white', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    itemStyle={{ color: 'white' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-none shadow-xl col-span-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Up Next</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mt-2">
              {[
                { time: "10:00 AM", title: "Team Standup", type: "Meeting", color: "bg-blue-500" },
                { time: "11:30 AM", title: "Review PRs", type: "Deep Work", color: "bg-purple-500" },
                { time: "01:00 PM", title: "Lunch Break", type: "Break", color: "bg-emerald-500" },
                { time: "02:00 PM", title: "Architecture Sync", type: "Meeting", color: "bg-blue-500" },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-lg ${item.color}`}>
                    {item.time.split(' ')[0]}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.type}</p>
                  </div>
                  <Target className="w-5 h-5 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
