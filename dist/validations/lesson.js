"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLessonBody = void 0;
const zod_1 = require("zod");
const validateLessonBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string({
            required_error: "lesson.validation.name",
        }),
        class: zod_1.z.string({
            required_error: "lesson.validation.class",
        }),
        teacher: zod_1.z.string({
            required_error: "lesson.validation.teacher",
        }),
        subject: zod_1.z.string({
            required_error: "lesson.validation.subject",
        }),
        day: zod_1.z.string({
            required_error: "lesson.validation.day",
        }),
        startTime: zod_1.z.string({
            required_error: "lesson.validation.startTime",
        }),
        endTime: zod_1.z.string({
            required_error: "lesson.validation.endTime",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateLessonBody = validateLessonBody;
