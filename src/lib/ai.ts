import { prisma } from "./db";

function getTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = 6; h < 24; h++) {
    slots.push(`${h.toString().padStart(2, "0")}:00`);
    slots.push(`${h.toString().padStart(2, "0")}:30`);
  }
  return slots;
}

export async function generateDailyPlan(
  userId: string
): Promise<
  Array<{ time: string; title: string; type: string; duration: number }>
> {
  const tasks = await prisma.task.findMany({
    where: { userId, status: { not: "DONE" } },
    orderBy: [{ priority: "asc" }, { dueDate: "asc" }],
    take: 5,
  });

  const priorityOrder: Record<string, number> = {
    URGENT: 0,
    HIGH: 1,
    MEDIUM: 2,
    LOW: 3,
  };

  const sorted = tasks.sort(
    (a, b) =>
      (priorityOrder[a.priority] ?? 99) - (priorityOrder[b.priority] ?? 99)
  );

  const slots = getTimeSlots();
  const schedule = sorted.map((task, i) => ({
    time: slots[i * 2] || "09:00",
    title: task.title,
    type: "task",
    duration: task.estimatedMinutes || 60,
  }));

  return schedule;
}

export async function getAIResponse(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }>
): Promise<string> {
  const lastMessages = conversationHistory.slice(-6);

  const context = lastMessages
    .map((m) => `${m.role}: ${m.content}`)
    .join("\n");

  const currentHour = new Date().getHours();
  const timeGreeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 18
        ? "Good afternoon"
        : "Good evening";

  if (
    userMessage.toLowerCase().includes("plan") ||
    userMessage.toLowerCase().includes("schedule")
  ) {
    return `${timeGreeting}! Based on your current tasks, I'd recommend tackling high-priority items first. Would you like me to generate a daily plan for you?`;
  }

  if (
    userMessage.toLowerCase().includes("productivity") ||
    userMessage.toLowerCase().includes("score")
  ) {
    return "Your productivity score is calculated based on task completion, habits tracked, and focus time. Let me know if you'd like specific tips to improve!";
  }

  if (
    userMessage.toLowerCase().includes("hello") ||
    userMessage.toLowerCase().includes("hi")
  ) {
    return `Hello! I'm your LifeOS AI assistant. I can help you manage tasks, track habits, plan your day, and optimize productivity. How can I help you today?`;
  }

  return `I understand you're asking about: "${userMessage}". As your AI productivity assistant, I can help with task management, habit tracking, daily planning, and productivity insights. Could you provide more details so I can better assist you?`;
}

export function calculateProductivityScore(
  tasksCompleted: number,
  tasksMissed: number,
  focusMinutes: number,
  habitsCompleted: number
): number {
  const taskRatio =
    tasksCompleted + tasksMissed > 0
      ? tasksCompleted / (tasksCompleted + tasksMissed)
      : 0;

  const taskScore = taskRatio * 40;
  const focusScore = Math.min(focusMinutes / 120, 1) * 30;
  const habitScore = Math.min(habitsCompleted / 5, 1) * 30;

  return Math.round(Math.min(taskScore + focusScore + habitScore, 100));
}

export function analyzeTimeBlocks(
  schedule: Array<{ time: string; title: string; type: string; duration?: number }>
): Array<{ type: string; insight: string }> {
  const insights: Array<{ type: string; insight: string }> = [];

  const taskCount = schedule.filter((b) => b.type === "task").length;
  const breakCount = schedule.filter((b) => b.type === "break").length;

  if (taskCount > 6) {
    insights.push({
      type: "warning",
      insight:
        "You have more than 6 tasks scheduled. Consider prioritizing the most important ones.",
    });
  }

  if (breakCount < 2) {
    insights.push({
      type: "suggestion",
      insight:
        "Schedule at least 2 short breaks throughout the day to maintain focus.",
    });
  }

  const totalDuration = schedule.reduce(
    (sum, b) => sum + (b.duration || 60),
    0
  );
  if (totalDuration > 480) {
    insights.push({
      type: "warning",
      insight:
        "Your schedule exceeds 8 hours. Consider adjusting expectations to avoid burnout.",
    });
  }

  return insights;
}
