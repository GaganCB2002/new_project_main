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

export async function getTasks() {
  const user = await getUser();
  if (!user) return [];
  
  return prisma.task.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { project: true }
  });
}

export async function createTask(data: { title: string; priority: string; status: string }) {
  const user = await getUser();
  if (!user) throw new Error("Unauthorized");
  
  const task = await prisma.task.create({
    data: {
      userId: user.id,
      title: data.title,
      priority: data.priority,
      status: data.status,
    }
  });
  
  revalidatePath("/tasks");
  return task;
}

export async function updateTaskStatus(taskId: string, status: string) {
  const user = await getUser();
  if (!user) throw new Error("Unauthorized");
  
  const task = await prisma.task.update({
    where: { id: taskId, userId: user.id },
    data: { 
      status,
      completedAt: status === "DONE" ? new Date() : null
    }
  });
  
  revalidatePath("/tasks");
  return task;
}

export async function deleteTask(taskId: string) {
  const user = await getUser();
  if (!user) throw new Error("Unauthorized");
  
  await prisma.task.delete({
    where: { id: taskId, userId: user.id }
  });
  
  revalidatePath("/tasks");
}
