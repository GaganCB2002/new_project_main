"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = await getSession(token);
  return session?.user || null;
}

export async function getHabits() {
  const user = await getUser();
  if (!user) return [];
  
  return prisma.habit.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { logs: true }
  });
}

export async function createHabit(data: { name: string; icon: string; color: string; targetMinutes: number }) {
  const user = await getUser();
  if (!user) throw new Error("Unauthorized");
  
  const habit = await prisma.habit.create({
    data: {
      userId: user.id,
      name: data.name,
      icon: data.icon,
      color: data.color,
      frequency: "DAILY",
      targetCount: data.targetMinutes,
    }
  });
  
  revalidatePath("/habits");
  return habit;
}

export async function toggleHabitLog(habitId: string) {
  const user = await getUser();
  if (!user) throw new Error("Unauthorized");
  
  // Minimal toggle log for today
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  
  const existingLog = await prisma.habitLog.findFirst({
    where: { 
      habitId, 
      logDate: { gte: startOfDay } 
    }
  });
  
  if (existingLog) {
    await prisma.habitLog.delete({ where: { id: existingLog.id } });
  } else {
    await prisma.habitLog.create({
      data: {
        habitId,
        userId: user.id,
        logDate: new Date(),
        count: 1,
        completed: true
      }
    });
  }
  
  revalidatePath("/habits");
}
