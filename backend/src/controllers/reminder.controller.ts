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
        const { title, description, remindAt } = req.body;
        if (!title || !remindAt) return res.status(400).json({ message: "title and remindAt are required" });

        const reminder = await Reminder.create({
            user: new Types.ObjectId(userId),
            title,
            description,
            remindAt: new Date(remindAt)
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
        res.json(reminders);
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
        res.json(rem);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function updateReminder(req: Request, res: Response) {
    try {
        const userId = getUserId(req);
        const { id } = req.params;
        const update = req.body;
        if (update.remindAt) update.remindAt = new Date(update.remindAt);

        const rem = await Reminder.findOneAndUpdate({ _id: id, user: userId }, update, { new: true });
        if (!rem) return res.status(404).json({ message: "Reminder not found" });
        res.json(rem);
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
