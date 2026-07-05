import express from "express";
import authenticate from "../middleware/auth.middleware.js";
import {
  getNotifications,
  markAllAsRead,
  markAsRead,
} from "../controllers/notification.controller.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getNotifications);

router.put("/:id/read", markAsRead);

router.patch("/all/read", markAllAsRead);

export default router;
