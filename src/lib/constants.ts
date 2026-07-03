export const APP_NAME = "LifeOS AI";

export const APP_DESCRIPTION =
  "Your AI-powered productivity operating system for life";

export const PRODUCTIVITY_SCORE_MAX = 100;

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Tasks", href: "/tasks", icon: "CheckSquare" },
  { label: "Habits", href: "/habits", icon: "Target" },
  { label: "Calendar", href: "/calendar", icon: "Calendar" },
  { label: "Planner", href: "/planner", icon: "Brain" },
  { label: "Journal", href: "/journal", icon: "BookOpen" },
  { label: "Chat", href: "/chat", icon: "MessageSquare" },
  { label: "Analytics", href: "/analytics", icon: "BarChart3" },
  { label: "Settings", href: "/settings", icon: "Settings" },
] as const;

export const PRIORITY_COLORS = {
  LOW: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  MEDIUM: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
  HIGH: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  URGENT: "text-red-500 bg-red-500/10 border-red-500/20",
} as const;

export const STATUS_COLORS = {
  TODO: "text-muted-foreground bg-muted border-border",
  IN_PROGRESS: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
  DONE: "text-green-500 bg-green-500/10 border-green-500/20",
} as const;

export const TASK_TYPES = [
  "TODO",
  "IN_PROGRESS",
  "DONE",
] as const;

export const FREQUENCY_OPTIONS = [
  { value: "DAILY", label: "Daily" },
  { value: "WEEKLY", label: "Weekly" },
  { value: "MONTHLY", label: "Monthly" },
] as const;

export const GOAL_CATEGORIES = [
  { key: "fitnessGoals", label: "Fitness", icon: "Dumbbell" },
  { key: "healthGoals", label: "Health", icon: "Heart" },
  { key: "careerGoals", label: "Career", icon: "Briefcase" },
  { key: "learningGoals", label: "Learning", icon: "GraduationCap" },
  { key: "personalGoals", label: "Personal", icon: "User" },
] as const;

export const REMINDER_STYLES = [
  { value: "GENTLE", label: "Gentle" },
  { value: "BALANCED", label: "Balanced" },
  { value: "STRICT", label: "Strict" },
] as const;

export const TIMEZONE_OPTIONS = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
] as const;
