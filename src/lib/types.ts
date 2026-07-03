import type {
  User,
  UserPreferences,
  Task,
  Project,
  Habit,
  HabitLog,
  DailyPlan,
  Notification,
  ChatMessage,
  ProductivityScore,
} from "@prisma/client";

export type UserWithPreferences = User & { preferences: UserPreferences | null };

export type TaskWithProject = Task & {
  project: Project | null;
  subTasks: Task[];
};

export type HabitWithLogs = Habit & { logs: HabitLog[] };

export type DailyPlanWithDetails = DailyPlan;

export type NotificationWithTask = Notification & { task: Task | null };

export type ChatMessageWithUser = ChatMessage & { user: User };

export type ProductivityScoreWithUser = ProductivityScore & { user: User };

export type TimeBlock = {
  id: string;
  time: string;
  title: string;
  type: string;
  duration?: number;
};

export type GoalCategory =
  | "fitness"
  | "health"
  | "career"
  | "learning"
  | "personal";

export type ViewMode = "list" | "board" | "calendar";

export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
