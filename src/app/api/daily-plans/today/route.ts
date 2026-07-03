import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { generateDailyPlan } from "@/lib/ai";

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

    const plan = await prisma.dailyPlan.findUnique({
      where: { userId_planDate: { userId, planDate: today } },
    });

    if (!plan) {
      return NextResponse.json({ plan: null }, { status: 200 });
    }

    return NextResponse.json(
      {
        plan: {
          ...plan,
          schedule: plan.schedule ? JSON.parse(plan.schedule) : null,
          aiSuggestions: plan.aiSuggestions
            ? JSON.parse(plan.aiSuggestions)
            : null,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get today plan error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const schedule = await generateDailyPlan(userId);

    const plan = await prisma.dailyPlan.upsert({
      where: { userId_planDate: { userId, planDate: today } },
      update: {
        schedule: JSON.stringify(schedule),
        isGenerated: true,
      },
      create: {
        userId,
        planDate: today,
        schedule: JSON.stringify(schedule),
        isGenerated: true,
      },
    });

    return NextResponse.json(
      {
        ...plan,
        schedule: plan.schedule ? JSON.parse(plan.schedule) : null,
        aiSuggestions: plan.aiSuggestions
          ? JSON.parse(plan.aiSuggestions)
          : null,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Generate today plan error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
