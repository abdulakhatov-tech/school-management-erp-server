"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const EventSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    class: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "class",
        default: null,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: "admin", // Dynamically reference either admin or teacher
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected", "finished"],
        default: "pending",
    },
}, {
    timestamps: true,
});
const AnnouncementModel = (0, mongoose_1.model)("event", EventSchema);
exports.default = AnnouncementModel;
