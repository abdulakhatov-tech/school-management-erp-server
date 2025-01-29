"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEvebtBody = void 0;
const zod_1 = require("zod");
const validateEvebtBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({
            required_error: "event.validation.name",
        }),
        description: zod_1.z.string({
            required_error: "event.validation.description",
        }),
        startDate: zod_1.z.string({
            required_error: "event.validation.startDate",
        }),
        endDate: zod_1.z.string({
            required_error: "event.validation.endDate",
        }),
        class: zod_1.z.string().optional(),
        createdBy: zod_1.z.string({
            required_error: "event.validation.createdBy",
        }),
        createdByModel: zod_1.z.enum(["admin", "super-admin", "teacher"], {
            required_error: "event.validation.createdByModel",
            invalid_type_error: "event.validation.invalid_createdByModel",
        }),
        status: zod_1.z.enum(["pending", "approved", "rejected", "finished"], {
            required_error: "event.validation.status",
            invalid_type_error: "event.validation.invalid_status",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateEvebtBody = validateEvebtBody;
