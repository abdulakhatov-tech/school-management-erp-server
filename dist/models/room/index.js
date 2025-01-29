"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const RoomSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    capacity: {
        type: Number,
        required: true,
    },
    // lessons: [
    //   {
    //     type: Schema.Types.ObjectId,
    //     ref: "lesson",
    //   },
    // ],
}, {
    timestamps: true,
});
const RoomModel = (0, mongoose_1.model)("room", RoomSchema);
exports.default = RoomModel;
