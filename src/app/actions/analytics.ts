"use server";

import { prisma } from "@/lib/db";
import { cookies } from "next/headers";
import { getSession, SESSION_COOKIE_NAME } from "@/lib/auth";

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = await getSession(token);
  return session?.user || null;
}

export async function getSystemLogs() {
  const user = await getUser();
  if (!user) {
    // Return dummy logs for prototype if not logged in
    return [];
  }
  
  return prisma.systemLog.findMany({
    where: { userId: user.id },
    orderBy: { timestamp: "desc" },
    take: 100 // limit to last 100 entries
  });
}
