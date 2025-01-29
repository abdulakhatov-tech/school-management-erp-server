"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const status_1 = require("../../../interfaces/status");
const StudentSchema = new mongoose_1.Schema({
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
        enum: status_1.StudentStatusEnum,
        default: "enrolled",
    },
    role: {
        type: String,
        default: "student",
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
        enum: ["male", "female"],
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
    parent: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "parent",
        default: null,
    },
    class: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "class",
        required: true,
    },
    attendances: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "attendance",
            default: null,
        },
    ],
    results: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "result",
            default: null,
        },
    ],
    payments: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "payment",
            default: null,
        },
    ],
}, {
    timestamps: true,
});
const StudentModel = (0, mongoose_1.model)("student", StudentSchema);
exports.default = StudentModel;
