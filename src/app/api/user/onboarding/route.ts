import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";
import { onboardingSchema } from "@/lib/validations";
import { hashPassword } from "@/lib/auth";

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

    const preferences = await prisma.userPreferences.findUnique({
      where: { userId },
    });

    return NextResponse.json(
      {
        onboardingComplete: preferences?.onboardingComplete ?? false,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Check onboarding error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const userId = await getUserId(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = onboardingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { personalInfo, routine, goals, preferences } = parsed.data;

    await prisma.user.update({
      where: { id: userId },
      data: {
        name: personalInfo.name,
        email: personalInfo.email,
        ...(personalInfo.password
          ? { passwordHash: await hashPassword(personalInfo.password) }
          : {}),
      },
    });

    await prisma.userPreferences.upsert({
      where: { userId },
      update: {
        timezone: personalInfo.timezone,
        language: personalInfo.language,
        profession: personalInfo.profession,
        age: personalInfo.age,
        wakeUpTime: routine.wakeUpTime,
        sleepTime: routine.sleepTime,
        officeStart: routine.officeStart,
        officeEnd: routine.officeEnd,
        workingDays: routine.workingDays
          ? JSON.stringify(routine.workingDays)
          : undefined,
        fitnessGoals: goals.fitnessGoals
          ? JSON.stringify(goals.fitnessGoals)
          : undefined,
        healthGoals: goals.healthGoals
          ? JSON.stringify(goals.healthGoals)
          : undefined,
        careerGoals: goals.careerGoals
          ? JSON.stringify(goals.careerGoals)
          : undefined,
        learningGoals: goals.learningGoals
          ? JSON.stringify(goals.learningGoals)
          : undefined,
        personalGoals: goals.personalGoals
          ? JSON.stringify(goals.personalGoals)
          : undefined,
        reminderStyle: preferences?.reminderStyle ?? routine.reminderStyle,
        notificationSound:
          preferences?.notificationSound ?? routine.notificationSound,
        onboardingComplete: true,
      },
      create: {
        userId,
        timezone: personalInfo.timezone,
        language: personalInfo.language,
        profession: personalInfo.profession,
        age: personalInfo.age,
        wakeUpTime: routine.wakeUpTime,
        sleepTime: routine.sleepTime,
        officeStart: routine.officeStart,
        officeEnd: routine.officeEnd,
        workingDays: routine.workingDays
          ? JSON.stringify(routine.workingDays)
          : undefined,
        fitnessGoals: goals.fitnessGoals
          ? JSON.stringify(goals.fitnessGoals)
          : undefined,
        healthGoals: goals.healthGoals
          ? JSON.stringify(goals.healthGoals)
          : undefined,
        careerGoals: goals.careerGoals
          ? JSON.stringify(goals.careerGoals)
          : undefined,
        learningGoals: goals.learningGoals
          ? JSON.stringify(goals.learningGoals)
          : undefined,
        personalGoals: goals.personalGoals
          ? JSON.stringify(goals.personalGoals)
          : undefined,
        onboardingComplete: true,
      },
    });

    return NextResponse.json(
      { message: "Onboarding completed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Save onboarding error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
