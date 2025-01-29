"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRoomBody = void 0;
const zod_1 = require("zod");
const validateRoomBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({ required_error: "room.validation.roomNameRequired" }),
        capacity: zod_1.z.number({ required_error: "room.validation.capacityRequired" }),
    });
    return schema.parseAsync(data);
};
exports.validateRoomBody = validateRoomBody;
