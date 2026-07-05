import { api } from "./axios";

export const getEmployees = (params?: any) =>
  api.get("/employees", { params });

export const createEmployee = (data: any) =>
  api.post("/employees", data);

export const updateEmployee = (id: number, data: any) =>
  api.put(`/employees/${id}`, data);

export const deleteEmployee = (id: number) =>
  api.delete(`/employees/${id}`);