"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, TrendingUp, Flame } from "lucide-react";
import { useAlarm } from "@/components/providers/AlarmProvider";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Scroll3DWrapper } from "@/components/ui/Scroll3DWrapper";
import { SliceScrollWrapper } from "@/components/ui/SliceScrollWrapper";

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

export default function DashboardPage() {
  const { missedCount } = useAlarm();

  return (
    <Scroll3DWrapper depth={40}>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Good Morning, John</h1>
          <p className="text-sm text-muted-foreground mt-1">Here is your daily productivity summary.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2.5 bg-primary/5 border border-primary/10 rounded-lg">
          <span className="text-sm font-medium text-primary">Score: 92/100</span>
        </div>
      </div>

      {missedCount > 0 && (
        <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-destructive shrink-0" />
          <div>
            <p className="text-sm font-medium text-destructive">
              {missedCount >= 3
                ? "Alarm active — you have ignored multiple task alerts."
                : `${missedCount} unacknowledged task alert${missedCount > 1 ? "s" : ""}.`}
            </p>
          </div>
        </div>
      )}

      <SliceScrollWrapper direction="left">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-sm text-muted-foreground">Tasks Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">12/15</div>
            <Progress value={80} className="h-1.5 mt-2" />
            <p className="text-xs text-muted-foreground mt-1.5">80% completion rate today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-sm text-muted-foreground">Focus Hours</span>
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">4.5h</div>
            <Progress value={65} className="h-1.5 mt-2" />
            <p className="text-xs text-muted-foreground mt-1.5">+1.2h vs yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <span className="text-sm text-muted-foreground">Habit Streak</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">14 Days</div>
            <div className="flex gap-1 mt-2">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${i < 5 ? "bg-orange-500" : "bg-muted"}`} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">Keep it going</p>
          </CardContent>
        </Card>
      </div>
      </SliceScrollWrapper>

      <SliceScrollWrapper direction="right">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <span className="text-sm font-medium">Productivity Trend</span>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} dx={-8} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid var(--border)", background: "var(--popover)", color: "var(--popover-foreground)" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <span className="text-sm font-medium">Up Next</span>
            <button className="text-xs text-primary hover:underline">View All</button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {schedule.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                    {item.time.split(" ")[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      </SliceScrollWrapper>
    </div>
    </Scroll3DWrapper>
  );
}
