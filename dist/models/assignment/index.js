"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const AssignmentSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    dueDate: {
        type: Date,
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
    timestamps: true
});
const AssignmentModel = (0, mongoose_1.model)("assignment", AssignmentSchema);
exports.default = AssignmentModel;
