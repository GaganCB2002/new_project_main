"use client";

import { useState } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BrainCircuit, GripVertical, Plus } from "lucide-react";
import { TiltCard } from "@/components/landing/MicroInteractions";
import { updateDailyPlan } from "@/app/actions/planner";

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  type: string;
}

const defaultSchedule: ScheduleItem[] = [
  { id: "1", time: "07:00 AM", title: "Morning Routine & Workout", type: "Habit" },
  { id: "2", time: "09:00 AM", title: "Deep Work: Project Architecture", type: "Task" },
  { id: "3", time: "11:30 AM", title: "Team Sync", type: "Meeting" },
  { id: "4", time: "12:30 PM", title: "Lunch & Walk", type: "Break" },
  { id: "5", time: "01:30 PM", title: "Code Reviews", type: "Task" },
  { id: "6", time: "03:30 PM", title: "Client Presentation", type: "Meeting" },
  { id: "7", time: "05:00 PM", title: "Inbox Zero", type: "Task" },
];

export default function PlannerClient({ initialSchedule, dateStr }: { initialSchedule: ScheduleItem[] | null; dateStr: string }) {
  const [schedule, setSchedule] = useState<ScheduleItem[]>(initialSchedule || defaultSchedule);
  const [isSaving, setIsSaving] = useState(false);

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(schedule);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setSchedule(items);
    
    setIsSaving(true);
    try {
      await updateDailyPlan(dateStr, items);
    } catch (e) {
      console.error(e);
    }
    setIsSaving(false);
  };

  const handleAddBlock = async () => {
    const newBlock: ScheduleItem = {
      id: Date.now().toString(),
      time: "06:00 PM",
      title: "New Block",
      type: "Task"
    };
    const newSchedule = [...schedule, newBlock];
    setSchedule(newSchedule);
    
    setIsSaving(true);
    try {
      await updateDailyPlan(dateStr, newSchedule);
    } catch (e) {
      console.error(e);
    }
    setIsSaving(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Smart Daily Planner</h1>
          <p className="text-sm text-muted-foreground mt-1">AI-generated schedule for today.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled={isSaving}>
            <BrainCircuit className="w-4 h-4 mr-2" />
            {isSaving ? "Saving..." : "Re-optimize"}
          </Button>
          <Button size="sm" onClick={handleAddBlock} disabled={isSaving}>
            <Plus className="w-4 h-4 mr-2" />
            Add Block
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TiltCard className="md:col-span-2">
          <Card>
            <CardHeader>
              <span className="text-sm font-medium">Today's Schedule</span>
            </CardHeader>
            <CardContent>
              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="schedule">
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                      {schedule.map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`flex items-center gap-4 p-3.5 rounded-lg border transition-all ${
                                snapshot.isDragging
                                  ? "border-primary/50 bg-primary/5 shadow-md"
                                  : "border-border/50 hover:border-border hover:bg-muted/30"
                              }`}
                            >
                              <div
                                {...provided.dragHandleProps}
                                className="text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
                              >
                                <GripVertical className="w-4 h-4" />
                              </div>
                              <span className="text-sm font-medium text-primary w-20 shrink-0">{item.time}</span>
                              <span className="text-sm flex-1">{item.title}</span>
                              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">{item.type}</span>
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
        </TiltCard>

        <div className="space-y-4">
          <TiltCard>
          <Card className="bg-primary/5 border-primary/10">
            <CardHeader>
              <span className="text-sm font-medium flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-primary" />
                AI Insights
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 rounded-lg bg-background/60 text-sm">
                <span className="font-medium text-primary">Peak Energy:</span>
                <p className="text-xs text-muted-foreground mt-1">Most productive between 9–11 AM. Complex work scheduled there.</p>
              </div>
              <div className="p-3 rounded-lg bg-background/60 text-sm">
                <span className="font-medium text-primary">Burnout Warning:</span>
                <p className="text-xs text-muted-foreground mt-1">No proper break in 3 days. 12:30 PM is locked for a walk.</p>
              </div>
            </CardContent>
          </Card>
          </TiltCard>

          <TiltCard>
          <Card>
            <CardHeader>
              <span className="text-sm font-medium">Unscheduled Tasks</span>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="p-3 rounded-lg border border-dashed border-border text-sm flex justify-between items-center cursor-pointer hover:bg-muted/30 transition-colors">
                <span>Update Resume</span>
                <span className="text-xs text-muted-foreground">30m</span>
              </div>
              <div className="p-3 rounded-lg border border-dashed border-border text-sm flex justify-between items-center cursor-pointer hover:bg-muted/30 transition-colors">
                <span>Call Mom</span>
                <span className="text-xs text-muted-foreground">15m</span>
              </div>
            </CardContent>
          </Card>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}
