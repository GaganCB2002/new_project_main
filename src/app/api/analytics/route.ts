import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { calculateProductivityScore } from "@/lib/ai";

async function getUserId(request: NextRequest): Promise<string | null> {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = await getSession(token);
  return session?.userId ?? null;
}

export async function GET(request: NextRequest) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const scores = await prisma.productivityScore.findMany({
      where: {
        userId,
        scoreDate: { gte: sevenDaysAgo, lte: today },
      },
      orderBy: { scoreDate: "asc" },
    });

    const tasksCompleted = await prisma.task.count({
      where: {
        userId,
        completedAt: { gte: sevenDaysAgo },
        status: "DONE",
      },
    });

    const tasksMissed = await prisma.task.count({
      where: {
        userId,
        dueDate: { gte: sevenDaysAgo, lte: today },
        status: { not: "DONE" },
      },
    });

    const habitsToday = await prisma.habitLog.count({
      where: {
        userId,
        logDate: today,
        completed: true,
      },
    });

    const totalHabits = await prisma.habit.count({
      where: { userId, isActive: true },
    });

    const focusMinutes = scores.reduce(
      (sum: number, s: any) => sum + s.focusMinutes,
      0
    );

    const weeklyScore = calculateProductivityScore(
      tasksCompleted,
      tasksMissed,
      focusMinutes,
      habitsToday
    );

    let currentStreak = 0;
    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      const score = await prisma.productivityScore.findUnique({
        where: { userId_scoreDate: { userId, scoreDate: date } },
      });

      if (score && score.dailyScore >= 50) {
        currentStreak++;
      } else {
        break;
      }
    }

    const habitsCompletionRate =
      totalHabits > 0
        ? Math.round((habitsToday / totalHabits) * 100)
        : 0;

    return NextResponse.json(
      {
        currentStreak,
        weeklyScore,
        tasksCompleted,
        tasksMissed,
        focusMinutes,
        habitsCompletionRate,
        scores: scores.map((s: any) => ({
          ...s,
          date: s.scoreDate,
        })),
        period: {
          from: sevenDaysAgo,
          to: today,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
