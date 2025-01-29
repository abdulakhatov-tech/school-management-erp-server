"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateExamBody = void 0;
const zod_1 = require("zod");
const validateExamBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({
            required_error: "exam.validation.name",
        }),
        startTime: zod_1.z.string({
            required_error: "exam.validation.startTime",
        }),
        endTime: zod_1.z.string({
            required_error: "exam.validation.endTime",
        }),
        lesson: zod_1.z.string({
            required_error: "exam.validation.lesson",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateExamBody = validateExamBody;
