import prisma from "../config/prisma.js";
import { createNotification } from "./notification.service.js";

export const createTask = async (data, createdById) => {
  const {
    title,
    description,
    priority,
    status,
    startDate,
    dueDate,
    assignedToId,
    attachment,
  } = data;

  if (new Date(dueDate) < new Date(startDate)) {
    throw new Error("Due date cannot be earlier than start date.");
  }

  const employee = await prisma.user.findUnique({
    where: {
      id: Number(assignedToId),
    },
  });

  if (!employee || employee.role !== "EMPLOYEE") {
    throw new Error("Employee not found.");
  }

  const task = await prisma.task.create({
    data: {
      title,
      description,
      priority,
      status,
      startDate: new Date(startDate),
      dueDate: new Date(dueDate),
      attachment,
      assignedToId: Number(assignedToId),
      createdById,
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });

  await createNotification({
    userId: task.assignedToId,
    title: "New Task Assigned",
    message: `You have been assigned "${task.title}"`,
  });

  return task;
};

export const getTasks = async (user) => {
  const where =
    user.role === "ADMIN"
      ? {}
      : {
          assignedToId: user.id,
        };

  return prisma.task.findMany({
    where,
    include: {
      assignedTo: true,
      createdBy: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getTaskById = async (id, user) => {
  const task = await prisma.task.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  if (user.role !== "ADMIN" && task.assignedToId !== user.id) {
    throw new Error("Access denied.");
  }

  return task;
};

export const updateTask = async (id, data, user) => {
  const task = await prisma.task.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  if (task.status === "COMPLETED") {
    throw new Error("Completed task cannot be edited.");
  }

  if (user.role !== "ADMIN" && task.assignedToId !== user.id) {
    throw new Error("Access denied.");
  }

  if (
    data.startDate &&
    data.dueDate &&
    new Date(data.dueDate) < new Date(data.startDate)
  ) {
    throw new Error("Due date cannot be earlier than start date.");
  }

  const updateData = {
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: data.status,
    startDate: new Date(data.startDate),
    dueDate: new Date(data.dueDate),
    assignedToId: Number(data.assignedToId),
  };

  const updatedTask = await prisma.task.update({
    where: {
      id: Number(id),
    },
    data: updateData,
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });

  if (updatedTask.status === "COMPLETED") {
    await createNotification({
      userId: updatedTask.createdById,
      title: "Task Completed",
      message: `"${updatedTask.title}" has been completed.`,
    });
  }

  return updatedTask;
};

export const updateTaskStatusService = async (taskId, status) => {
  return await prisma.task.update({
    where: {
      id: Number(taskId),
    },
    data: {
      status,
    },
  });
};

export const deleteTask = async (id) => {
  const task = await prisma.task.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  await prisma.task.delete({
    where: {
      id: Number(id),
    },
  });
};
