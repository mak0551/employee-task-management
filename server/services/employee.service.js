import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

export const createEmployee = async (data) => {
  const {
    fullName,
    email,
    password,
    role,
    department,
    designation,
  } = data;

  const existingEmployee = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingEmployee) {
    throw new Error("Employee already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const employee = await prisma.user.create({
    data: {
      fullName,
      email,
      password: hashedPassword,
      role,
      department,
      designation,
    },
  });

  delete employee.password;

  return employee;
};

export const getEmployees = async ({
  page = 1,
  limit = 10,
  search = "",
  sort = "createdAt",
  order = "desc",
}) => {
  page = Number(page);
  limit = Number(limit);

  const where = {
    role: "EMPLOYEE",
    OR: [
      {
        fullName: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        email: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        department: {
          contains: search,
          mode: "insensitive",
        },
      },
    ],
  };

  const [employees, total] = await prisma.$transaction([
    prisma.user.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        [sort]: order,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        department: true,
        designation: true,
        createdAt: true,
      },
    }),

    prisma.user.count({
      where,
    }),
  ]);

  return {
    employees,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

export const getEmployeeById = async (id) => {
  const employee = await prisma.user.findUnique({
    where: {
      id: Number(id),
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      department: true,
      designation: true,
      createdAt: true,
    },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  return employee;
};

export const updateEmployee = async (id, data) => {
  const employee = await prisma.user.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  const updated = await prisma.user.update({
    where: {
      id: Number(id),
    },
    data,
  });

  delete updated.password;

  return updated;
};

export const deleteEmployee = async (id) => {
  const employee = await prisma.user.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!employee) {
    throw new Error("Employee not found");
  }

  await prisma.user.delete({
    where: {
      id: Number(id),
    },
  });

  return;
};