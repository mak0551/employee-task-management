import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";

import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/layout/ProtectedRoute";
import Employees from "../pages/employees/Employees";
import Tasks from "../pages/tasks/Tasks";
import Notifications from "../pages/notifications/Notifications";
import Reports from "../pages/reports/Reports";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/employees" element={<Employees />} />

        <Route path="/tasks" element={<Tasks />} />

        <Route path="/notifications" element={<Notifications />} />

        <Route path="/reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}
