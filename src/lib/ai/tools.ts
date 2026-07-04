import { tool } from 'ai';
import { z } from 'zod';
import { prisma } from '../db';

export const aiTools = {
  getTasks: tool({
    description: 'Get the user\'s current tasks from the database. Useful for planning or checking productivity.',
    inputSchema: z.object({
      userId: z.string().describe('The ID of the user. Use "demo-user" if unknown.'),
      status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
    }),
    execute: async ({ userId, status }: any) => {
      let targetUserId = userId;
      if (userId === "demo-user") {
        const firstUser = await prisma.user.findFirst();
        if (firstUser) targetUserId = firstUser.id;
      }
      
      const tasks = await prisma.task.findMany({
        where: { 
          ...(targetUserId !== "demo-user" ? { userId: targetUserId } : {}),
          ...(status ? { status } : {}) 
        },
        orderBy: { createdAt: 'desc' }
      });
      return JSON.parse(JSON.stringify(tasks));
    },
  }),

  getHabits: tool({
    description: 'Get the user\'s habits to see their routines.',
    inputSchema: z.object({
      userId: z.string().describe('The ID of the user. Use "demo-user" if unknown.'),
    }),
    execute: async ({ userId }: any) => {
      let targetUserId = userId;
      if (userId === "demo-user") {
        const firstUser = await prisma.user.findFirst();
        if (firstUser) targetUserId = firstUser.id;
      }
      const habits = await prisma.habit.findMany({
        where: targetUserId !== "demo-user" ? { userId: targetUserId } : {},
      });
      return JSON.parse(JSON.stringify(habits));
    },
  }),

  updateTaskStatus: tool({
    description: 'Update the status of a specific task (e.g. mark it as DONE).',
    inputSchema: z.object({
      taskId: z.string().describe('The unique ID of the task.'),
      status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']),
    }),
    execute: async ({ taskId, status }: any) => {
      const task = await prisma.task.update({
        where: { id: taskId },
        data: { status },
      });
      return JSON.parse(JSON.stringify(task));
    },
  }),
};
