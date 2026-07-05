import cron from "node-cron";
import prisma from "../config/prisma.js";
import { createNotification } from "../services/notification.service.js";

cron.schedule("0 9 * * *", async () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const start = new Date(tomorrow);
  start.setHours(0, 0, 0, 0);

  const end = new Date(tomorrow);
  end.setHours(23, 59, 59, 999);

  const tasks = await prisma.task.findMany({
    where: {
      dueDate: {
        gte: start,
        lte: end,
      },
      status: {
        not: "COMPLETED",
      },
    },
  });

  for (const task of tasks) {
    await createNotification({
      userId: task.assignedToId,
      title: "Task Due Tomorrow",
      message: `"${task.title}" is due tomorrow.`,
    });
  }
});