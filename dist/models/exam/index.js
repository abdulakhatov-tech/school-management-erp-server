"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const ExamSchema = new mongoose_1.Schema({
    name: {
        type: String,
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
    lesson: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "lesson",
        required: true,
    },
    results: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "result",
        },
    ],
}, {
    timestamps: true,
});
const ExamModel = (0, mongoose_1.model)("exam", ExamSchema);
exports.default = ExamModel;
