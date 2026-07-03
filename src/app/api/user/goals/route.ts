import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { goalsSchema } from "@/lib/validations";

async function getUserId(request: NextRequest): Promise<string | null> {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = await getSession(token);
  return session?.userId ?? null;
}

export async function PATCH(request: NextRequest) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = goalsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updateData: Record<string, string | undefined> = {};
    if (parsed.data.fitnessGoals)
      updateData.fitnessGoals = JSON.stringify(parsed.data.fitnessGoals);
    if (parsed.data.healthGoals)
      updateData.healthGoals = JSON.stringify(parsed.data.healthGoals);
    if (parsed.data.careerGoals)
      updateData.careerGoals = JSON.stringify(parsed.data.careerGoals);
    if (parsed.data.learningGoals)
      updateData.learningGoals = JSON.stringify(parsed.data.learningGoals);
    if (parsed.data.personalGoals)
      updateData.personalGoals = JSON.stringify(parsed.data.personalGoals);

    const preferences = await prisma.userPreferences.upsert({
      where: { userId },
      update: updateData,
      create: {
        userId,
        ...updateData,
      },
    });

    return NextResponse.json({ preferences }, { status: 200 });
  } catch (error) {
    console.error("Update goals error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
