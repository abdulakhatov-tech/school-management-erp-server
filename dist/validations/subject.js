"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSubjectBody = void 0;
const zod_1 = require("zod");
const validateSubjectBody = (data) => {
    const schema = zod_1.z.object({
        name: zod_1.z
            .string({
            required_error: "subject.validation.name",
        })
            .min(1, { message: "subject.validation.name" }),
        imgUrl: zod_1.z
            .string({
            required_error: "subject.validation.imgUrl",
        })
            .url({ message: "subject.validation.invalidImgUrl" }),
        description: zod_1.z
            .string({
            required_error: "subject.validation.description",
        })
            .min(1, { message: "subject.validation.description" }),
        status: zod_1.z.string({
            required_error: "subject.status_required",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateSubjectBody = validateSubjectBody;
