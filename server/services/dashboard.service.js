import prisma from "../config/prisma.js";

export const getAdminDashboard = async () => {
  const [
    totalEmployees,
    totalTasks,
    completedTasks,
    pendingTasks,
  ] = await Promise.all([
    prisma.user.count({
      where: {
        role: "EMPLOYEE",
      },
    }),

    prisma.task.count(),

    prisma.task.count({
      where: {
        status: "COMPLETED",
      },
    }),

    prisma.task.count({
      where: {
        NOT: {
          status: "COMPLETED",
        },
      },
    }),
  ]);

  return {
    totalEmployees,
    totalTasks,
    completedTasks,
    pendingTasks,
  };
};

export const getEmployeeDashboard = async (userId) => {
  const now = new Date();

  const [
    myTasks,
    completed,
    pending,
    overdue,
  ] = await Promise.all([
    prisma.task.count({
      where: {
        assignedToId: userId,
      },
    }),

    prisma.task.count({
      where: {
        assignedToId: userId,
        status: "COMPLETED",
      },
    }),

    prisma.task.count({
      where: {
        assignedToId: userId,
        status: {
          in: ["PENDING", "IN_PROGRESS"],
        },
      },
    }),

    prisma.task.count({
      where: {
        assignedToId: userId,
        dueDate: {
          lt: now,
        },
        status: {
          not: "COMPLETED",
        },
      },
    }),
  ]);

  return {
    myTasks,
    completed,
    pending,
    overdue,
  };
};