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

export async function getDailyPlan(dateString: string) {
  const user = await getUser();
  if (!user) return null;

  // Find the plan for the specific date
  // Since date matching in SQLite with DateTime can be tricky, we'll fetch today's plan
  // In a real app we'd do a range query for the date bounds.
  // For simplicity, we just look for a plan created today
  const startOfDay = new Date(dateString);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(dateString);
  endOfDay.setHours(23, 59, 59, 999);

  let plan = await prisma.dailyPlan.findFirst({
    where: {
      userId: user.id,
      planDate: {
        gte: startOfDay,
        lte: endOfDay,
      }
    }
  });

  if (!plan) {
    // Return null so the client can use the default schedule
    return null;
  }

  return plan;
}

export async function updateDailyPlan(dateString: string, scheduleItems: any[]) {
  const user = await getUser();
  if (!user) throw new Error("Unauthorized");

  const startOfDay = new Date(dateString);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(dateString);
  endOfDay.setHours(23, 59, 59, 999);

  let plan = await prisma.dailyPlan.findFirst({
    where: {
      userId: user.id,
      planDate: {
        gte: startOfDay,
        lte: endOfDay,
      }
    }
  });

  if (plan) {
    plan = await prisma.dailyPlan.update({
      where: { id: plan.id },
      data: {
        schedule: JSON.stringify(scheduleItems)
      }
    });
  } else {
    // Create new plan if it doesn't exist for today
    plan = await prisma.dailyPlan.create({
      data: {
        userId: user.id,
        planDate: new Date(), // use now for simplicity
        schedule: JSON.stringify(scheduleItems),
      }
    });
  }

  revalidatePath("/planner");
  return plan;
}
