"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateResultBody = void 0;
const zod_1 = require("zod");
const validateResultBody = (data) => {
    const schema = zod_1.z.object({
        score: zod_1.z
            .number({
            required_error: "result.validation.score",
            invalid_type_error: "result.validation.score.invalidType",
        })
            .min(0, "result.validation.score.min")
            .max(100, "result.validation.score.max"),
        description: zod_1.z
            .string({
            required_error: "result.validation.description",
        })
            .min(1, {
            message: "result.validation.description",
        }),
        student: zod_1.z
            .string({
            required_error: "result.validation.student",
        })
            .min(1, "result.validation.student"),
        class: zod_1.z
            .string({
            required_error: "result.validation.class",
        })
            .min(1, "result.validation.class"),
        exam: zod_1.z.string().optional(),
        assignment: zod_1.z.string().optional(),
    });
    return schema.parseAsync(data);
};
exports.validateResultBody = validateResultBody;
