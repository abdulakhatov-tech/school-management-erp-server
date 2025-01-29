"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const AttendanceSchema = new mongoose_1.Schema({
    date: {
        type: Date,
        required: true,
        default: Date.now,
    },
    present: {
        type: Boolean,
        default: false,
    },
    late: {
        type: Boolean,
        default: false,
    },
    minutesLate: {
        type: Number,
        default: 0,
    },
    student: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "student",
        required: true,
    },
    lesson: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "lesson",
        required: true,
    },
    class: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "class",
        required: true,
    },
}, {
    timestamps: true,
});
const AttendanceModel = (0, mongoose_1.model)("attendance", AttendanceSchema);
exports.default = AttendanceModel;
