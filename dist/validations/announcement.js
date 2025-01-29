"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAnnouncementBody = void 0;
const zod_1 = require("zod");
const validateAnnouncementBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({
            required_error: "announcement.validation.name",
        }),
        description: zod_1.z.string({
            required_error: "announcement.validation.description",
        }),
        date: zod_1.z.string({
            required_error: "announcement.validation.date",
        }),
        class: zod_1.z.string().optional(),
        createdBy: zod_1.z.string({
            required_error: "announcement.validation.createdBy",
        }),
        createdByModel: zod_1.z.enum(["admin", "super-admin", "teacher"], {
            required_error: "announcement.validation.createdByModel",
            invalid_type_error: "announcement.validation.invalid_createdByModel",
        }),
        status: zod_1.z.enum(["pending", "approved", "rejected", "finished"], {
            required_error: "announcement.validation.status",
            invalid_type_error: "announcement.validation.invalid_status",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateAnnouncementBody = validateAnnouncementBody;
