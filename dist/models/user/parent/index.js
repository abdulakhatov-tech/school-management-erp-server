"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const status_1 = require("../../../interfaces/status");
const ParentSchema = new mongoose_1.Schema({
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
        enum: status_1.ParentStatusEnum,
        default: "active",
    },
    role: {
        type: String,
        default: "parent",
    },
    profilePhoto: {
        type: String,
        default: null,
    },
    children: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "student",
        },
    ],
}, {
    timestamps: true,
});
const ParentModel = (0, mongoose_1.model)("parent", ParentSchema);
exports.default = ParentModel;
