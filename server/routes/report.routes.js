import express from "express";

import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

import * as reportController from "../controllers/report.controller.js";

const router = express.Router();

router.use(authenticate);

router.use(authorize("ADMIN"));

router.get("/completed", reportController.completedReport);

router.get("/pending", reportController.pendingReport);

router.get("/employee", reportController.employeeWiseReport);

router.get("/excel", reportController.exportExcel);

router.get("/csv", reportController.exportCSV);

export default router;