import express from "express";
import * as taskController from "../controllers/task.controller.js";
import authenticate from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.use(authenticate);

router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  upload.single("attachment"),
  taskController.createTask,
);

router.get("/", taskController.getTasks);

router.get("/:id", taskController.getTaskById);

router.put(
  "/:id",
  authenticate,
  upload.single("attachment"),
  taskController.updateTask,
);

router.put("/:id/status", taskController.updateTaskStatus);

router.delete("/:id", authorize("ADMIN"), taskController.deleteTask);

export default router;
