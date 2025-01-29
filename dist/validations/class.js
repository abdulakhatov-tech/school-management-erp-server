"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateClassBody = void 0;
const zod_1 = require("zod");
const validateClassBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({
            required_error: "class.validation.name",
        }),
        status: zod_1.z.string({
            required_error: "class.validation.status",
        }),
        teacher: zod_1.z.string({
            required_error: "class.validation.teacher",
        }),
        room: zod_1.z.string({
            required_error: "class.validation.room",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateClassBody = validateClassBody;
