import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";

async function getUserId(request: NextRequest): Promise<string | null> {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = await getSession(token);
  return session?.userId ?? null;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const habit = await prisma.habit.findFirst({
      where: { id, userId },
    });

    if (!habit) {
      return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    }

    const where: Record<string, unknown> = { habitId: id };

    if (from) {
      where.logDate = { gte: new Date(from) };
    }
    if (to) {
      where.logDate = { ...(where.logDate as object), lte: new Date(to) };
    }

    const logs = await prisma.habitLog.findMany({
      where,
      orderBy: { logDate: "asc" },
    });

    return NextResponse.json({ logs }, { status: 200 });
  } catch (error) {
    console.error("Get habit logs error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const habit = await prisma.habit.findFirst({
      where: { id, userId },
    });

    if (!habit) {
      return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingLog = await prisma.habitLog.findUnique({
      where: { habitId_logDate: { habitId: id, logDate: today } },
    });

    let log;

    if (existingLog) {
      log = await prisma.habitLog.update({
        where: { id: existingLog.id },
        data: {
          completed: !existingLog.completed,
          count: existingLog.completed ? 0 : habit.targetCount,
        },
      });
    } else {
      log = await prisma.habitLog.create({
        data: {
          habitId: id,
          userId,
          logDate: today,
          count: habit.targetCount,
          completed: true,
        },
      });
    }

    return NextResponse.json({ log }, { status: 200 });
  } catch (error) {
    console.error("Toggle habit log error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
