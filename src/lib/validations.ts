import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]).optional(),
  projectId: z.string().uuid().optional(),
  dueDate: z.string().datetime().optional(),
  estimatedMinutes: z.number().int().positive().optional(),
  labels: z.array(z.string()).optional(),
  isRecurring: z.boolean().optional(),
  recurrenceRule: z.string().optional(),
  parentTaskId: z.string().uuid().optional(),
});

export const habitSchema = z.object({
  name: z.string().min(1),
  icon: z.string().optional(),
  color: z.string().optional(),
  frequency: z.enum(["DAILY", "WEEKLY", "MONTHLY"]).optional(),
  targetCount: z.number().int().positive().optional(),
  unit: z.string().optional(),
  reminderTime: z.string().optional(),
});

export const dailyPlanSchema = z.object({
  schedule: z
    .array(z.object({ time: z.string(), title: z.string(), type: z.string() }))
    .optional(),
  aiSuggestions: z.array(z.string()).optional(),
});

export const notificationSchema = z.object({
  title: z.string(),
  body: z.string(),
  type: z.string().optional(),
  taskId: z.string().uuid().optional(),
});

export const chatSchema = z.object({
  content: z.string().min(1),
});

export const settingsSchema = z.object({
  timezone: z.string().optional(),
  language: z.string().optional(),
  wakeUpTime: z.string().optional(),
  sleepTime: z.string().optional(),
  officeStart: z.string().optional(),
  officeEnd: z.string().optional(),
  workingDays: z.array(z.string()).optional(),
  reminderStyle: z.enum(["GENTLE", "BALANCED", "STRICT"]).optional(),
  notificationSound: z.string().optional(),
});

export const goalsSchema = z.object({
  fitnessGoals: z.array(z.string()).optional(),
  healthGoals: z.array(z.string()).optional(),
  careerGoals: z.array(z.string()).optional(),
  learningGoals: z.array(z.string()).optional(),
  personalGoals: z.array(z.string()).optional(),
});

const personalInfoSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  profession: z.string().optional(),
  age: z.number().int().positive().optional(),
  timezone: z.string().default("UTC"),
  language: z.string().default("en"),
});

const routineSchema = z.object({
  wakeUpTime: z.string().optional(),
  sleepTime: z.string().optional(),
  officeStart: z.string().optional(),
  officeEnd: z.string().optional(),
  workingDays: z.array(z.string()).optional(),
  reminderStyle: z.enum(["GENTLE", "BALANCED", "STRICT"]).optional(),
  notificationSound: z.string().optional(),
});

export const onboardingSchema = z.object({
  personalInfo: personalInfoSchema,
  routine: routineSchema,
  goals: goalsSchema,
  preferences: z
    .object({
      reminderStyle: z.enum(["GENTLE", "BALANCED", "STRICT"]).optional(),
      notificationSound: z.string().optional(),
    })
    .optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type TaskInput = z.infer<typeof taskSchema>;
export type HabitInput = z.infer<typeof habitSchema>;
export type DailyPlanInput = z.infer<typeof dailyPlanSchema>;
export type NotificationInput = z.infer<typeof notificationSchema>;
export type ChatInput = z.infer<typeof chatSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type GoalsInput = z.infer<typeof goalsSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
