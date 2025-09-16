import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes";
import reminderRoutes from "./routes/reminder.routes";
import { errorHandler } from "./middlewares/error.middleware";
import "express-async-errors"; // enables throwing async errors directly

export function createApp() {
    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(morgan("dev"));

    app.get("/", (req, res) => res.send("Task Reminder API"));

    app.use("/api/auth", authRoutes);
    app.use("/api/reminders", reminderRoutes);

    // error handler last
    app.use(errorHandler);

    return app;
}
