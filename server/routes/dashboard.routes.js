import express from "express";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import {
  adminDashboard,
  employeeDashboard,
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get(
  "/admin",
  authenticate,
  authorize("ADMIN"),
  adminDashboard
);

router.get(
  "/employee",
  authenticate,
  authorize("EMPLOYEE"),
  employeeDashboard
);

export default router;