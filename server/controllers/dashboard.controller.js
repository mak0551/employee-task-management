import * as dashboardService from "../services/dashboard.service.js";

export const adminDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getAdminDashboard();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const employeeDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getEmployeeDashboard(
      req.user.id
    );

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};