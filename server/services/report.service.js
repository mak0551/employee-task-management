import prisma from "../config/prisma.js";

export const completedTasks = async () => {
  return prisma.task.findMany({
    where: {
      status: "COMPLETED",
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });
};

export const pendingTasks = async () => {
  return prisma.task.findMany({
    where: {
      status: {
        in: ["PENDING", "IN_PROGRESS"],
      },
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });
};

export const employeeWiseTasks = async () => {
  return prisma.user.findMany({
    where: {
      role: "EMPLOYEE",
    },
    include: {
      assignedTasks: true,
    },
  });
};