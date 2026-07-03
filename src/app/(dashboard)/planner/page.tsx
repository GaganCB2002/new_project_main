"use client";

import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, GripVertical, Plus } from "lucide-react";

// Initial schedule
const initialSchedule = [
  { id: "1", time: "07:00 AM", title: "Morning Routine & Workout", type: "Habit" },
  { id: "2", time: "09:00 AM", title: "Deep Work: Project Architecture", type: "Task" },
  { id: "3", time: "11:30 AM", title: "Team Sync", type: "Meeting" },
  { id: "4", time: "12:30 PM", title: "Lunch & Walk", type: "Break" },
  { id: "5", time: "01:30 PM", title: "Code Reviews", type: "Task" },
  { id: "6", time: "03:30 PM", title: "Client Presentation", type: "Meeting" },
  { id: "7", time: "05:00 PM", title: "Inbox Zero", type: "Task" },
];

export default function PlannerPage() {
  const [schedule, setSchedule] = useState(initialSchedule);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = Array.from(schedule);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setSchedule(items);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Smart Daily Planner</h1>
          <p className="text-muted-foreground mt-1">AI has generated your optimal schedule for today.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="glass rounded-xl h-10">
            <BrainCircuit className="w-4 h-4 mr-2" />
            Re-optimize
          </Button>
          <Button className="rounded-xl h-10">
            <Plus className="w-4 h-4 mr-2" />
            Add Block
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card className="glass border-none shadow-xl">
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="schedule">
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="space-y-3"
                    >
                      {schedule.map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`flex items-center p-4 rounded-2xl transition-all ${
                                snapshot.isDragging 
                                  ? "bg-primary/20 shadow-xl scale-105 z-50 ring-2 ring-primary" 
                                  : "bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10"
                              }`}
                            >
                              <div
                                {...provided.dragHandleProps}
                                className="mr-4 text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
                              >
                                <GripVertical className="w-5 h-5" />
                              </div>
                              <div className="w-24 font-semibold text-primary">{item.time}</div>
                              <div className="flex-1 font-medium">{item.title}</div>
                              <div className="text-xs font-semibold px-3 py-1 rounded-full bg-background/50 text-muted-foreground">
                                {item.type}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass border-none shadow-xl bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <BrainCircuit className="w-5 h-5 mr-2 text-primary" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-background/60 rounded-xl text-sm">
                <span className="font-semibold text-primary">Peak Energy:</span> You are usually most productive between 9 AM and 11 AM. I've scheduled your most complex task there.
              </div>
              <div className="p-3 bg-background/60 rounded-xl text-sm">
                <span className="font-semibold text-primary">Burnout Warning:</span> You haven't taken a proper break in 3 days. The 12:30 PM block is locked for a walk.
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg">Unscheduled Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 border border-border/50 border-dashed rounded-xl text-sm flex justify-between items-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <span>Update Resume</span>
                <span className="text-xs text-muted-foreground">30m</span>
              </div>
              <div className="p-3 border border-border/50 border-dashed rounded-xl text-sm flex justify-between items-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <span>Call Mom</span>
                <span className="text-xs text-muted-foreground">15m</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
