"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAssignmentBody = void 0;
const zod_1 = require("zod");
const validateAssignmentBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({
            required_error: "assignment.validation.name",
        }),
        startDate: zod_1.z.string({
            required_error: "assignment.validation.startDate",
        }),
        dueDate: zod_1.z.string({
            required_error: "assignment.validation.dueDate",
        }),
        lesson: zod_1.z.string({
            required_error: "assignment.validation.lesson",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateAssignmentBody = validateAssignmentBody;
