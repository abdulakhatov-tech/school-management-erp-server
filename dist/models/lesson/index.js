"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const LessonSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    day: {
        type: String,
        enum: ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"],
        required: true,
    },
    startTime: {
        type: String,
        required: true,
    },
    endTime: {
        type: String,
        required: true,
    },
    subject: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "subject",
        required: true,
    },
    class: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "class",
        required: true,
    },
    teacher: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "teacher",
        required: true,
    },
    videos: [
        {
            type: String,
            default: "",
        },
    ],
    exams: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "exam",
        },
    ],
    assignments: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "assignment",
        },
    ],
    attendances: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "attendance",
        },
    ],
    status: {
        type: String,
        enum: ["scheduled", "ongoing", "completed", "cancelled"],
        default: "scheduled",
    },
}, {
    timestamps: true,
});
const LessonModel = (0, mongoose_1.model)("lesson", LessonSchema);
exports.default = LessonModel;
