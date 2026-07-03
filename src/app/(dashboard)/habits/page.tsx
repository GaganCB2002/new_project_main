"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Plus, Dumbbell, Book, Brain, Coffee, Music, Wind, Flame, CheckCircle2, Circle } from "lucide-react";

const habits = [
  { id: 1, name: "Morning Workout", icon: Dumbbell, color: "bg-orange-500", streak: 14, target: 30, current: 30, completed: true, frequency: "Daily" },
  { id: 2, name: "Read 30 mins", icon: Book, color: "bg-blue-500", streak: 7, target: 30, current: 25, completed: false, frequency: "Daily" },
  { id: 3, name: "Meditation", icon: Wind, color: "bg-purple-500", streak: 21, target: 15, current: 15, completed: true, frequency: "Daily" },
  { id: 4, name: "Learn Spanish", icon: Brain, color: "bg-emerald-500", streak: 5, target: 20, current: 10, completed: false, frequency: "Daily" },
  { id: 5, name: "Hydrate (8 glasses)", icon: Coffee, color: "bg-cyan-500", streak: 30, target: 8, current: 5, completed: false, frequency: "Daily" },
  { id: 6, name: "Practice Guitar", icon: Music, color: "bg-pink-500", streak: 3, target: 20, current: 20, completed: true, frequency: "Daily" },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const heatmapData = [
  { day: "Mon", value: 4 },
  { day: "Tue", value: 3 },
  { day: "Wed", value: 5 },
  { day: "Thu", value: 2 },
  { day: "Fri", value: 4 },
  { day: "Sat", value: 1 },
  { day: "Sun", value: 3 },
];

export default function HabitsPage() {
  const [habitList, setHabitList] = useState(habits);

  const toggleHabit = (id: number) => {
    setHabitList(prev => prev.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Habits</h1>
          <p className="text-muted-foreground mt-1">Track and build your daily routines.</p>
        </div>
        <Button className="rounded-xl h-10 shadow-lg shadow-primary/25">
          <Plus className="w-4 h-4 mr-2" />
          New Habit
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habitList.map((habit, index) => (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="glass border-none shadow-xl overflow-hidden group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${habit.color} shadow-lg`}>
                      <habit.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{habit.name}</h3>
                      <p className="text-xs text-muted-foreground">{habit.frequency}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    className={`transition-all duration-300 ${habit.completed ? 'text-emerald-500 scale-110' : 'text-muted-foreground hover:text-emerald-500'}`}
                  >
                    {habit.completed ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                  </button>
                </div>

                <div className="flex items-center space-x-2 mb-4">
                  <Flame className={`w-5 h-5 ${habit.streak >= 14 ? 'text-orange-500' : 'text-muted-foreground'}`} />
                  <span className="text-sm font-semibold">{habit.streak} day streak</span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Today's target</span>
                    <span className="font-medium">{habit.current}/{habit.target} min</span>
                  </div>
                  <Progress
                    value={(habit.current / habit.target) * 100}
                    className="h-2.5 bg-black/10 dark:bg-white/10"
                    indicatorClassName={habit.color}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="glass border-none shadow-xl">
        <CardHeader>
          <CardTitle>View All Habits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Habit</th>
                  {weekDays.map(day => (
                    <th key={day} className="text-center py-3 px-3 font-medium text-muted-foreground">{day}</th>
                  ))}
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Streak</th>
                </tr>
              </thead>
              <tbody>
                {habitList.map((habit, idx) => (
                  <tr key={habit.id} className="border-b border-border/30 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${habit.color}`}>
                          <habit.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-medium">{habit.name}</span>
                      </div>
                    </td>
                    {weekDays.map((day, i) => (
                      <td key={i} className="text-center py-4 px-3">
                        <div className={`w-6 h-6 rounded-md mx-auto ${i < heatmapData[idx % 7].value ? `${habit.color} opacity-${Math.min(60 + i * 10, 100)}` : 'bg-black/10 dark:bg-white/10'}`} />
                      </td>
                    ))}
                    <td className="text-right py-4 px-4">
                      <div className="inline-flex items-center space-x-1">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span className="font-bold">{habit.streak}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
