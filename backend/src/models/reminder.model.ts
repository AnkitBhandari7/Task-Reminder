import mongoose, { Schema, Document, Types } from "mongoose";

export interface IReminder extends Document {
    user: Types.ObjectId;
    title: string;
    description?: string;
    remindAt: Date;
    isDone: boolean;
     priority: string;
    createdAt: Date;
    updatedAt: Date;
}

const ReminderSchema: Schema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String },
    remindAt: { type: Date, required: true },
    isDone: { type: Boolean, default: false }
}, { timestamps: true });

export const Reminder = mongoose.model<IReminder>("Reminder", ReminderSchema);
