import { Request, Response } from "express";
import { Reminder } from "../models/reminder.model";
import { Types } from "mongoose";

const getUserId = (req: Request) => {
    const u = req.user as any;
    return u?.id || u?._id;
};

export async function createReminder(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const { title, description, remindAt, priority } = req.body;
        if (!title || !remindAt) return res.status(400).json({ message: "title and remindAt are required" });

        const reminder = await Reminder.create({
            user: new Types.ObjectId(userId),
            title,
            description,
            remindAt: new Date(remindAt),
            priority: priority || 'medium'
        });
        res.status(201).json(reminder);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function listReminders(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const reminders = await Reminder.find({ user: userId }).sort({ remindAt: 1 }).lean();

        // Format data to match frontend expectations
        const formattedReminders = reminders.map(rem => ({
            ...rem,
            id: rem._id, // Add id field for frontend compatibility
            completed: rem.isDone // Map isDone to completed for frontend
        }));

        res.json(formattedReminders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function getReminder(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const { id } = req.params;
        const rem = await Reminder.findOne({ _id: id, user: userId }).lean();
        if (!rem) return res.status(404).json({ message: "Reminder not found" });

        // Format for frontend
        const formattedReminder = {
            ...rem,
            id: rem._id,
            completed: rem.isDone
        };

        res.json(formattedReminder);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function updateReminder(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const { id } = req.params;
        const update = { ...req.body };

        // Map frontend field names to backend
        if (update.completed !== undefined) {
            update.isDone = update.completed;
            delete update.completed;
        }

        if (update.remindAt) {
            update.remindAt = new Date(update.remindAt);
        }

        const rem = await Reminder.findOneAndUpdate(
            { _id: id, user: userId },
            update,
            { new: true }
        );

        if (!rem) return res.status(404).json({ message: "Reminder not found" });

        // Format for frontend
        const formattedReminder = {
            ...rem.toObject(),
            id: rem._id,
            completed: rem.isDone
        };

        res.json(formattedReminder);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function toggleComplete(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const { id } = req.params;

        const reminder = await Reminder.findOne({ _id: id, user: userId });
        if (!reminder) return res.status(404).json({ message: "Reminder not found" });

        reminder.isDone = !reminder.isDone;
        await reminder.save();

        res.json({
            ...reminder.toObject(),
            id: reminder._id,
            completed: reminder.isDone
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function deleteReminder(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const { id } = req.params;
        const rem = await Reminder.findOneAndDelete({ _id: id, user: userId });
        if (!rem) return res.status(404).json({ message: "Reminder not found" });
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}