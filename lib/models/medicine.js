import mongoose from "mongoose";
import { stringifyCookie } from "next/dist/compiled/@edge-runtime/cookies";

const ReminderSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        index: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },

    times: [
        {
            type: String, // "08:00", "14:00", "21:00"
            required: true,
        },
    ],

    startDate: {
        type: String,
        required: true,

    },

    endDate: {
        type: String,
        required: true,
    },
});

export default mongoose.models.Reminder ||
    mongoose.model("Reminder", ReminderSchema);
