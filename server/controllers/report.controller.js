import ExcelJS from "exceljs";
import { createObjectCsvStringifier } from "csv-writer";

import * as reportService from "../services/report.service.js";

export const completedReport = async (req, res) => {
  const data = await reportService.completedTasks();

  res.json({
    success: true,
    data,
  });
};

export const pendingReport = async (req, res) => {
  const data = await reportService.pendingTasks();

  res.json({
    success: true,
    data,
  });
};

export const employeeWiseReport = async (req, res) => {
  const data = await reportService.employeeWiseTasks();

  res.json({
    success: true,
    data,
  });
};

export const exportExcel = async (req, res) => {
  const tasks = await reportService.completedTasks();

  const workbook = new ExcelJS.Workbook();

  const sheet = workbook.addWorksheet("Completed Tasks");

  sheet.columns = [
    { header: "ID", key: "id", width: 10 },
    { header: "Title", key: "title", width: 30 },
    { header: "Employee", key: "employee", width: 30 },
    { header: "Priority", key: "priority", width: 15 },
    { header: "Status", key: "status", width: 15 },
    { header: "Due Date", key: "dueDate", width: 20 },
  ];

  tasks.forEach((task) => {
    sheet.addRow({
      id: task.id,
      title: task.title,
      employee: task.assignedTo.fullName,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
    });
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=completed-tasks.xlsx"
  );

  await workbook.xlsx.write(res);

  res.end();
};
export const exportCSV = async (req, res) => {
  const tasks = await reportService.completedTasks();

  const csvWriter = createObjectCsvStringifier({
    header: [
      { id: "id", title: "ID" },
      { id: "title", title: "TITLE" },
      { id: "employee", title: "EMPLOYEE" },
      { id: "priority", title: "PRIORITY" },
      { id: "status", title: "STATUS" },
      { id: "dueDate", title: "DUE DATE" },
    ],
  });

  const records = tasks.map((task) => ({
    id: task.id,
    title: task.title,
    employee: task.assignedTo.fullName,
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate,
  }));

  const csv =
    csvWriter.getHeaderString() +
    csvWriter.stringifyRecords(records);

  res.setHeader("Content-Type", "text/csv");

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=completed-tasks.csv"
  );

  res.send(csv);
};