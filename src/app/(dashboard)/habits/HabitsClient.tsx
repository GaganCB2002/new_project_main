"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Plus, Dumbbell, Book, Brain, Coffee, Music, Wind, Flame, CheckCircle2, Circle } from "lucide-react";
import { Scroll3DWrapper } from "@/components/ui/Scroll3DWrapper";
import { SliceScrollWrapper } from "@/components/ui/SliceScrollWrapper";
import { createHabit, toggleHabitLog } from "@/app/actions/habits";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const ICONS: Record<string, any> = {
  Dumbbell, Book, Brain, Coffee, Music, Wind
};

export default function HabitsClient({ initialHabits }: { initialHabits: any[] }) {
  const [habitList, setHabitList] = useState(initialHabits);
  const [isCreating, setIsCreating] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");

  const handleToggleHabit = async (id: string) => {
    // Optimistic UI update
    setHabitList((prev) => prev.map((h) => {
      if (h.id === id) {
        const isCompleted = isHabitCompletedToday(h);
        return { ...h, tempCompleted: !isCompleted };
      }
      return h;
    }));
    await toggleHabitLog(id);
  };
  
  const isHabitCompletedToday = (habit: any) => {
    if (habit.tempCompleted !== undefined) return habit.tempCompleted;
    if (!habit.logs || habit.logs.length === 0) return false;
    const today = new Date().toDateString();
    return habit.logs.some((l: any) => new Date(l.date).toDateString() === today && l.completed);
  };

  const handleCreate = async () => {
    if (!newHabitName.trim()) return;
    setIsCreating(false);
    
    const h = await createHabit({
      name: newHabitName,
      icon: "Dumbbell",
      color: "bg-blue-500",
      targetMinutes: 30
    });
    setHabitList(prev => [{...h, logs: []}, ...prev]);
    setNewHabitName("");
  };

  return (
    <Scroll3DWrapper depth={60}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Habits</h1>
            <p className="text-sm text-muted-foreground mt-1">Track and build your daily routines.</p>
          </div>
          <Button size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Habit
          </Button>
        </div>
        
        {isCreating && (
          <div className="flex items-center gap-3 bg-card p-4 rounded-xl border shadow-sm mb-4">
            <Input 
              autoFocus
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              placeholder="Habit name (e.g. Read 30 mins)" 
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            />
            <Button onClick={handleCreate}>Save</Button>
            <Button variant="ghost" onClick={() => setIsCreating(false)}>Cancel</Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {habitList.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No habits tracked yet.
            </div>
          )}
          {habitList.map((habit, index) => {
            const Icon = ICONS[habit.icon] || Dumbbell;
            const completed = isHabitCompletedToday(habit);
            const current = completed ? habit.targetValue : 0;
            
            return (
              <SliceScrollWrapper key={habit.id} direction={index % 2 === 0 ? "left" : "right"}>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${habit.color || 'bg-primary'}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{habit.title}</p>
                          <p className="text-xs text-muted-foreground">{habit.frequency}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleHabit(habit.id)}
                        className={`transition-colors ${completed ? "text-emerald-500" : "text-muted-foreground hover:text-emerald-500"}`}
                      >
                        {completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 mb-3">
                      <Flame className={`w-4 h-4 text-muted-foreground`} />
                      <span className="text-sm font-medium">0 day streak</span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Today</span>
                        <span>{current}/{habit.targetValue}</span>
                      </div>
                      <Progress value={(current / habit.targetValue) * 100} className="h-1.5" />
                    </div>
                  </CardContent>
                </Card>
              </SliceScrollWrapper>
            );
          })}
        </div>
      </div>
    </Scroll3DWrapper>
  );
}
