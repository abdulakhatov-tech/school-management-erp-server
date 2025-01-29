"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSignIn = void 0;
const zod_1 = require("zod");
const validateSignIn = (data) => {
    const schema = zod_1.z.object({
        username: zod_1.z
            .string({
            required_error: "auth.validation.username",
        })
            .min(1, { message: "auth.validation.username" }),
        password: zod_1.z
            .string({ required_error: "auth.validation.password" })
            .min(1, { message: "auth.validation.password" }),
        sessionType: zod_1.z.enum(["rememberMe"]).optional(),
    });
    return schema.parseAsync(data);
};
exports.validateSignIn = validateSignIn;
