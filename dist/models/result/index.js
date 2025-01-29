"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const ResultSchema = new mongoose_1.Schema({
    score: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    student: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "student",
    },
    class: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "class",
        default: null,
    },
    exam: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "exam",
        default: null,
    },
    assignment: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "assignment",
        default: null,
    },
}, {
    timestamps: true,
});
const ResultModel = (0, mongoose_1.model)("result", ResultSchema);
exports.default = ResultModel;
