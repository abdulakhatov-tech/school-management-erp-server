"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAttendanceBody = void 0;
const zod_1 = require("zod");
const validateAttendanceBody = (data) => {
    const schema = zod_1.z.array(zod_1.z.object({
        date: zod_1.z.string({
            required_error: "attendance.validation.date",
        }),
        present: zod_1.z.boolean({
            required_error: "attendance.validation.present",
        }),
        late: zod_1.z.boolean({
            required_error: "attendance.validation.late",
        }),
        minutesLate: zod_1.z.number({
            required_error: "attendance.validation.minutesLate",
        }),
        student: zod_1.z.string({
            required_error: "attendance.validation.student",
        }),
        lesson: zod_1.z.string({
            required_error: "attendance.validation.lesson",
        }),
        class: zod_1.z.string({
            required_error: "attendance.validation.class",
        }),
    }));
    return schema.parseAsync(data);
};
exports.validateAttendanceBody = validateAttendanceBody;
