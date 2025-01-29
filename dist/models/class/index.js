"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const class_1 = require("./../../interfaces/class");
const ClassSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    capacity: {
        type: Number,
        default: 0,
    },
    teacher: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "teacher",
        required: true,
    },
    status: {
        type: String,
        enum: class_1.ClassStatusEnum,
        default: "pending",
    },
    room: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "room",
        required: true,
    },
    lessons: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "lesson",
        },
    ],
    students: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "student",
        },
    ],
}, {
    timestamps: true,
});
const ClassModel = (0, mongoose_1.model)("class", ClassSchema);
exports.default = ClassModel;
