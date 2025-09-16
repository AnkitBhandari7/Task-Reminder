import { Router } from "express";
import {
    createReminder,
    listReminders,
    getReminder,
    updateReminder,
    deleteReminder
} from "../controllers/reminder.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.use(authMiddleware); // all below require auth

router.post("/", createReminder);
router.get("/", listReminders);
router.get("/:id", getReminder);
router.put("/:id", updateReminder);
router.delete("/:id", deleteReminder);

export default router;
