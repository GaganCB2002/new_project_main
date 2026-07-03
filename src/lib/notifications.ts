import { prisma } from "./db";

export async function createNotification(
  userId: string,
  title: string,
  body: string,
  type: string = "INFO",
  taskId?: string
) {
  return prisma.notification.create({
    data: {
      userId,
      title,
      body,
      type,
      taskId,
    },
  });
}

export async function getUnreadCount(userId: string): Promise<number> {
  return prisma.notification.count({
    where: { userId, isRead: false },
  });
}

export async function markAsRead(notificationId: string) {
  return prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true, readAt: new Date() },
  });
}

export async function markAllAsRead(userId: string) {
  return prisma.notification.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true, readAt: new Date() },
  });
}

export async function escalateNotification(
  notificationId: string,
  taskId: string
) {
  const notification = await prisma.notification.findUnique({
    where: { id: notificationId },
  });

  if (!notification) return null;

  const newReminderCount = notification.reminderCount + 1;

  if (newReminderCount > 3) {
    return prisma.notification.create({
      data: {
        userId: notification.userId,
        title: `ALARM: ${notification.title}`,
        body: `Escalated: ${notification.body}`,
        type: "ALARM",
        taskId,
        isAlarm: true,
      },
    });
  }

  return prisma.notification.update({
    where: { id: notificationId },
    data: { reminderCount: newReminderCount },
  });
}
