import { api } from "./axios";

export const getNotifications = () => api.get("/notifications");

export const markAsRead = (id: number) => api.put(`/notifications/${id}/read`);

export const markAllAsRead = () => api.patch("/notifications/all/read");
