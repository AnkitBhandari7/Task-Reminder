import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import * as reminderController from "../controllers/reminder.controller";

const router = express.Router();

// Apply auth middleware to all reminder routes
router.use(authMiddleware);

router.post("/", reminderController.createReminder);
router.get("/", reminderController.listReminders);
router.get("/:id", reminderController.getReminder);
router.put("/:id", reminderController.updateReminder);
router.patch("/:id/complete", reminderController.toggleComplete); // Add this route for toggling completion
router.delete("/:id", reminderController.deleteReminder);

export default router;