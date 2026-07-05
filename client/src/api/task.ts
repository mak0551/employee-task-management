import { api } from "./axios";

export const getTasks = (params?: any) => api.get("/tasks", { params });

export const createTask = (data: FormData) =>
  api.post("/tasks", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updateTask = (id: number, data: FormData) =>
  api.put(`/tasks/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updateTaskStatus = (id: number, status: string) =>
  api.put(`/tasks/${id}/status`, {
    status,
  });

export const deleteTask = (id: number) => api.delete(`/tasks/${id}`);
