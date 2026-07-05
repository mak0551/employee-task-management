import { api } from "./axios";

export const getCompletedReport = () =>
  api.get("/reports/completed");

export const getPendingReport = () =>
  api.get("/reports/pending");

export const getEmployeeWiseReport = () =>
  api.get("/reports/employee");

export const exportCSV = () =>
  api.get("/reports/csv", {
    responseType: "blob",
  });

export const exportExcel = () =>
  api.get("/reports/excel", {
    responseType: "blob",
  });