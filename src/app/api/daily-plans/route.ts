import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { dailyPlanSchema } from "@/lib/validations";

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

    const { searchParams } = new URL(request.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const where: Record<string, unknown> = { userId };

    if (from || to) {
      where.planDate = {};
      if (from) (where.planDate as Record<string, unknown>).gte = new Date(from);
      if (to) (where.planDate as Record<string, unknown>).lte = new Date(to);
    }

    const plans = await prisma.dailyPlan.findMany({
      where,
      orderBy: { planDate: "asc" },
    });

    const parsed = plans.map((plan) => ({
      ...plan,
      schedule: plan.schedule ? JSON.parse(plan.schedule) : null,
      aiSuggestions: plan.aiSuggestions
        ? JSON.parse(plan.aiSuggestions)
        : null,
    }));

    return NextResponse.json({ plans: parsed }, { status: 200 });
  } catch (error) {
    console.error("Get daily plans error:", error);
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

    const body = await request.json();
    const parsed = dailyPlanSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const schedule = parsed.data.schedule ?? [];
    const aiSuggestions = parsed.data.aiSuggestions ?? [];

    const planDateStr = body.planDate
      ? new Date(body.planDate)
      : new Date(new Date().setHours(0, 0, 0, 0));

    const plan = await prisma.dailyPlan.upsert({
      where: { userId_planDate: { userId, planDate: planDateStr } },
      update: {
        schedule: schedule.length > 0 ? JSON.stringify(schedule) : undefined,
        aiSuggestions:
          aiSuggestions.length > 0
            ? JSON.stringify(aiSuggestions)
            : undefined,
      },
      create: {
        userId,
        planDate: planDateStr,
        schedule: JSON.stringify(schedule),
        aiSuggestions: JSON.stringify(aiSuggestions),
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
    console.error("Upsert daily plan error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
