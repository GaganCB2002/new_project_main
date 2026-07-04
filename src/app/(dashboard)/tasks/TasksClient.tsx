"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, Calendar, List, LayoutGrid, CheckCircle2, Circle, MoreVertical, Flag } from "lucide-react";
import { Scroll3DWrapper } from "@/components/ui/Scroll3DWrapper";
import { SliceScrollWrapper } from "@/components/ui/SliceScrollWrapper";
import { createTask, updateTaskStatus } from "@/app/actions/tasks";
import { format } from "date-fns";

export default function TasksClient({ initialTasks }: { initialTasks: any[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [isCreating, setIsCreating] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const priorityIcon: Record<string, { icon: typeof Flag; className: string }> = {
    HIGH: { icon: Flag, className: "text-destructive" },
    MEDIUM: { icon: Flag, className: "text-orange-500" },
    LOW: { icon: Flag, className: "text-blue-500" },
    URGENT: { icon: Flag, className: "text-red-600 animate-pulse" }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "DONE" ? "TODO" : "DONE";
    // Optimistic update
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
    await updateTaskStatus(id, newStatus);
  };

  const handleCreateTask = async () => {
    if (!newTaskTitle.trim()) return;
    setIsCreating(false);
    
    // Optimistic dummy task
    const tempTask = {
      id: "temp-" + Date.now(),
      title: newTaskTitle,
      status: "TODO",
      priority: "MEDIUM",
      createdAt: new Date(),
    };
    setTasks(prev => [tempTask, ...prev]);
    
    const realTask = await createTask({
      title: newTaskTitle,
      priority: "MEDIUM",
      status: "TODO"
    });
    
    setTasks(prev => prev.map(t => t.id === tempTask.id ? realTask : t));
    setNewTaskTitle("");
  };

  return (
    <Scroll3DWrapper depth={60}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your priorities and projects.</p>
          </div>
          <Button size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </Button>
        </div>

        {isCreating && (
          <div className="flex items-center gap-3 bg-card p-3 rounded-lg border border-border/50 animate-in fade-in zoom-in-95">
            <Input 
              autoFocus
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="What needs to be done?" 
              onKeyDown={(e) => e.key === "Enter" && handleCreateTask()}
            />
            <Button onClick={handleCreateTask}>Save</Button>
            <Button variant="ghost" onClick={() => setIsCreating(false)}>Cancel</Button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search tasks..." className="pl-9" />
          </div>

          <Tabs defaultValue="list">
            <TabsList>
              <TabsTrigger value="list"><List className="w-4 h-4 mr-2" /> List</TabsTrigger>
              <TabsTrigger value="board"><LayoutGrid className="w-4 h-4 mr-2" /> Board</TabsTrigger>
              <TabsTrigger value="calendar"><Calendar className="w-4 h-4 mr-2" /> Calendar</TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="mt-4 space-y-2">
              {tasks.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No tasks yet. Click "New Task" to get started!
                </div>
              )}
              {tasks.map((task, index) => {
                const pInfo = priorityIcon[task.priority] || priorityIcon.MEDIUM;
                const Icon = pInfo.icon;
                return (
                  <SliceScrollWrapper key={task.id} direction={index % 2 === 0 ? "left" : "right"}>
                    <div className="flex items-center gap-4 p-3.5 rounded-lg border border-border/50 hover:border-border hover:bg-muted/30 transition-colors bg-card/50">
                      <button 
                        onClick={() => handleToggleStatus(task.id, task.status)}
                        className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
                      >
                        {task.status === "DONE" ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${task.status === "DONE" ? "line-through text-muted-foreground" : ""}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-muted-foreground">{task.project?.name || "Inbox"}</span>
                          <span className="text-xs text-muted-foreground">
                            {task.createdAt ? format(new Date(task.createdAt), "MMM d") : ""}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${pInfo.className}`} />
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </SliceScrollWrapper>
                );
              })}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Scroll3DWrapper>
  );
}
