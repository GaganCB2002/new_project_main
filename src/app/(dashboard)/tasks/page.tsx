"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, Calendar, List, LayoutGrid, CheckCircle2, Circle, MoreVertical, Flag } from "lucide-react";

const tasks = [
  { id: 1, title: "Finish Next.js UI integration", project: "LifeOS AI", priority: "high", status: "todo", date: "Today" },
  { id: 2, title: "Review PR #42", project: "Work", priority: "medium", status: "todo", date: "Today" },
  { id: 3, title: "Buy groceries", project: "Personal", priority: "low", status: "done", date: "Today" },
  { id: 4, title: "Schedule dentist appointment", project: "Health", priority: "medium", status: "in-progress", date: "Tomorrow" },
];

export default function TasksPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground mt-1">Manage your priorities and projects.</p>
        </div>
        <Button className="rounded-xl h-10 shadow-lg shadow-primary/25">
          <Plus className="w-4 h-4 mr-2" />
          New Task
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search tasks..." 
            className="pl-9 h-10 rounded-xl bg-background/50 border-border/50" 
          />
        </div>
        
        <Tabs defaultValue="list" className="w-[400px]">
          <TabsList className="grid w-full grid-cols-3 rounded-xl bg-black/5 dark:bg-white/5 p-1 h-12">
            <TabsTrigger value="list" className="rounded-lg h-10"><List className="w-4 h-4 mr-2" /> List</TabsTrigger>
            <TabsTrigger value="board" className="rounded-lg h-10"><LayoutGrid className="w-4 h-4 mr-2" /> Board</TabsTrigger>
            <TabsTrigger value="calendar" className="rounded-lg h-10"><Calendar className="w-4 h-4 mr-2" /> Calendar</TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="list" className="space-y-4 m-0">
              {tasks.map(task => (
                <div key={task.id} className={`p-4 glass rounded-2xl flex items-center gap-4 transition-all hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer ${task.status === 'done' ? 'opacity-60' : ''}`}>
                  <button className="flex-shrink-0 text-muted-foreground hover:text-primary transition-colors">
                    {task.status === 'done' ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold truncate ${task.status === 'done' ? 'line-through text-muted-foreground' : ''}`}>{task.title}</h3>
                    <div className="flex items-center space-x-3 mt-1 text-xs">
                      <span className="text-muted-foreground">{task.project}</span>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span className={task.date === 'Today' ? 'text-primary font-medium' : 'text-muted-foreground'}>{task.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    {task.priority === 'high' && <Flag className="w-4 h-4 text-destructive" />}
                    {task.priority === 'medium' && <Flag className="w-4 h-4 text-orange-500" />}
                    {task.priority === 'low' && <Flag className="w-4 h-4 text-blue-500" />}
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>
            
            <TabsContent value="board" className="m-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* To Do Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-semibold text-muted-foreground">To Do</h3>
                    <span className="bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded-full text-xs font-bold">2</span>
                  </div>
                  {tasks.filter(t => t.status === 'todo').map(task => (
                    <Card key={task.id} className="glass border-none shadow-md hover:shadow-xl transition-shadow cursor-pointer">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-medium px-2 py-1 rounded-md bg-primary/10 text-primary">{task.project}</span>
                          {task.priority === 'high' && <Flag className="w-4 h-4 text-destructive" />}
                        </div>
                        <h4 className="font-semibold">{task.title}</h4>
                        <div className="text-xs text-muted-foreground flex items-center">
                          <Calendar className="w-3 h-3 mr-1" /> {task.date}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* In Progress Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-semibold text-muted-foreground">In Progress</h3>
                    <span className="bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded-full text-xs font-bold">1</span>
                  </div>
                  {tasks.filter(t => t.status === 'in-progress').map(task => (
                    <Card key={task.id} className="glass border-none shadow-md hover:shadow-xl transition-shadow cursor-pointer">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-medium px-2 py-1 rounded-md bg-blue-500/10 text-blue-500">{task.project}</span>
                        </div>
                        <h4 className="font-semibold">{task.title}</h4>
                        <div className="text-xs text-muted-foreground flex items-center">
                          <Calendar className="w-3 h-3 mr-1" /> {task.date}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Done Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="font-semibold text-muted-foreground">Done</h3>
                    <span className="bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded-full text-xs font-bold">1</span>
                  </div>
                  {tasks.filter(t => t.status === 'done').map(task => (
                    <Card key={task.id} className="glass border-none shadow-md opacity-60">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-medium px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500">{task.project}</span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        </div>
                        <h4 className="font-semibold line-through text-muted-foreground">{task.title}</h4>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="calendar" className="m-0">
              <div className="glass rounded-3xl p-8 flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold mb-2">Calendar View</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Full calendar integration with dragging to reschedule tasks will be rendered here.
                  </p>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
