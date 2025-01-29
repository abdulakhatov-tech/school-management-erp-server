"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const status_1 = require("../../../interfaces/status");
const TeacherSchema = new mongoose_1.Schema({
    fullName: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        default: null,
    },
    password: {
        type: String,
        required: true,
    },
    isActive: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: status_1.TeacherStatusEnum,
        default: "pending",
    },
    role: {
        type: String,
        default: "teacher",
    },
    address: {
        type: String,
        required: true,
    },
    profilePhoto: {
        type: String,
        default: null,
    },
    gender: {
        type: String,
        enum: status_1.UserGenderEnum,
        required: true,
    },
    birthday: {
        type: Date,
        required: true,
    },
    bio: {
        type: String,
        default: null,
    },
    primaryClass: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "class",
        default: null,
    },
    subjects: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "subject",
        },
    ],
    lessons: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "lesson",
        },
    ],
    assignedClasses: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "class",
        },
    ],
}, {
    timestamps: true,
});
const TeacherModel = (0, mongoose_1.model)("teacher", TeacherSchema);
exports.default = TeacherModel;
