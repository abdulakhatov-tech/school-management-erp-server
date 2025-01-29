"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const SubjectSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    imgUrl: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["active", "inactive", "pending"],
        default: "pending",
    },
    teachers: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "teacher",
        },
    ],
    lessons: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "lesson",
        },
    ],
}, {
    timestamps: true,
});
const SubjectModel = (0, mongoose_1.model)("subject", SubjectSchema);
exports.default = SubjectModel;
