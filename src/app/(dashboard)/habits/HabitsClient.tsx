"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Plus, Dumbbell, Book, Brain, Coffee, Music, Wind, Flame, CheckCircle2, Circle } from "lucide-react";
import { Scroll3DWrapper } from "@/components/ui/Scroll3DWrapper";
import { createHabit, toggleHabitLog } from "@/app/actions/habits";
import { motion, AnimatePresence } from "framer-motion";
import { GlassPanel } from "@/components/landing/MicroInteractions";

const ICONS: Record<string, any> = {
  Dumbbell, Book, Brain, Coffee, Music, Wind
};

export default function HabitsClient({ initialHabits }: { initialHabits: any[] }) {
  const [habitList, setHabitList] = useState(initialHabits);
  const [isCreating, setIsCreating] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");

  const handleToggleHabit = async (id: string) => {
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
      <motion.div 
        className="space-y-10 py-8 px-4 sm:px-8 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-semibold tracking-tighter text-white">Habits</h1>
            <p className="text-lg text-white/50 mt-2 font-light">Track and build your daily routines seamlessly.</p>
          </div>
          <Button 
            size="lg" 
            className="rounded-full bg-white text-black hover:bg-white/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            onClick={() => setIsCreating(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            New Habit
          </Button>
        </div>
        
        <AnimatePresence>
          {isCreating && (
            <motion.div 
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: "auto", scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              className="overflow-hidden"
            >
              <GlassPanel className="flex items-center gap-4 p-4 rounded-3xl mb-8">
                <Input 
                  autoFocus
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="Habit name (e.g. Read 30 mins)" 
                  className="bg-transparent border-none text-lg text-white placeholder:text-white/30 focus-visible:ring-0 focus-visible:ring-offset-0"
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />
                <Button className="rounded-full bg-white text-black" onClick={handleCreate}>Save</Button>
                <Button variant="ghost" className="rounded-full text-white/70 hover:text-white" onClick={() => setIsCreating(false)}>Cancel</Button>
              </GlassPanel>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {habitList.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="col-span-full py-24 text-center text-white/30 text-xl font-light"
            >
              No habits tracked yet. Start building your routine.
            </motion.div>
          )}
          {habitList.map((habit, index) => {
            const Icon = ICONS[habit.icon] || Dumbbell;
            const completed = isHabitCompletedToday(habit);
            const current = completed ? habit.targetCount : 0;
            
            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <GlassPanel className="h-full transition-colors duration-500 hover:border-white/20">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${habit.color || 'bg-white/10'}`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-lg font-medium text-white">{habit.name}</p>
                          <p className="text-sm text-white/50 font-light">{habit.frequency}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleHabit(habit.id)}
                        className={`transition-all duration-300 hover:scale-110 ${completed ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" : "text-white/20 hover:text-white/60"}`}
                      >
                        {completed ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <Flame className={`w-4 h-4 ${completed ? "text-orange-400" : "text-white/30"}`} />
                      <span className="text-sm font-medium text-white/70">0 day streak</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-light text-white/60">
                        <span>Today's Progress</span>
                        <span>{current}/{habit.targetCount}</span>
                      </div>
                      <Progress value={(current / habit.targetCount) * 100} className="h-2 bg-white/10 [&>div]:bg-white" />
                    </div>
                  </CardContent>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Scroll3DWrapper>
  );
}
