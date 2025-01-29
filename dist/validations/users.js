"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCreateParent = exports.validateCreateStudent = exports.validateCreateTeacher = exports.validateCreateAdmin = void 0;
const zod_1 = require("zod");
const validateCreateAdmin = (data) => {
    const schema = zod_1.z.object({
        username: zod_1.z
            .string({ required_error: "users.validation.username" })
            .min(1, { message: "users.validation.username" }),
        password: zod_1.z
            .string({ required_error: "users.validation.password" })
            .min(1, { message: "users.validation.password" }),
        fullName: zod_1.z
            .string({ required_error: "users.validation.fullName" })
            .min(1, { message: "users.validation.fullName" }),
        phoneNumber: zod_1.z
            .string({ required_error: "users.validation.phoneNumber" })
            .min(1, { message: "users.validation.phoneNumber" }),
        email: zod_1.z
            .string()
            .email({ message: "users.validation.invalid_email" })
            .optional(),
        gender: zod_1.z.enum(["male", "female"], {
            required_error: "users.validation.gender",
        }),
        birthday: zod_1.z
            .string({ required_error: "users.validation.birthday" })
            .min(1, { message: "users.validation.birthday" }),
        address: zod_1.z
            .string({ required_error: "users.validation.address" })
            .min(1, { message: "users.validation.address" }),
        profilePhoto: zod_1.z
            .string({
            required_error: "users.validation.profilePhoto",
        })
            .url({ message: "users.validation.invalid_profilePhoto_url" }),
        status: zod_1.z
            .string({ required_error: "users.validation.status" })
            .min(1, { message: "users.validation.status" }),
        bio: zod_1.z.string().optional(),
    });
    return schema.parseAsync(data);
};
exports.validateCreateAdmin = validateCreateAdmin;
const validateCreateTeacher = (data) => {
    const schema = zod_1.z.object({
        username: zod_1.z
            .string({ required_error: "users.validation.username" })
            .min(1, { message: "users.validation.username" }),
        password: zod_1.z
            .string({ required_error: "users.validation.password" })
            .min(1, { message: "users.validation.password" }),
        fullName: zod_1.z
            .string({ required_error: "users.validation.fullName" })
            .min(1, { message: "users.validation.fullName" }),
        phoneNumber: zod_1.z
            .string({ required_error: "users.validation.phoneNumber" })
            .min(1, { message: "users.validation.phoneNumber" }),
        email: zod_1.z
            .string()
            .email({ message: "users.validation.invalid_email" })
            .optional(),
        gender: zod_1.z.enum(["male", "female"], {
            required_error: "users.validation.gender",
        }),
        birthday: zod_1.z
            .string({ required_error: "users.validation.birthday" })
            .min(1, { message: "users.validation.birthday" }),
        address: zod_1.z
            .string({ required_error: "users.validation.address" })
            .min(1, { message: "users.validation.address" }),
        profilePhoto: zod_1.z
            .string({
            required_error: "users.validation.profilePhoto",
        })
            .url({ message: "users.validation.invalid_profilePhoto_url" }),
        status: zod_1.z
            .string({ required_error: "users.validation.status" })
            .min(1, { message: "users.validation.status" }),
        bio: zod_1.z.string().optional(),
        subjects: zod_1.z
            .array(zod_1.z.string(), {
            required_error: "users.validation.subjects",
        })
            .min(1, { message: "users.validation.subjects" }),
        primaryClass: zod_1.z
            .string({
            required_error: "users.validation.primaryClass",
        })
            .min(1, {
            message: "users.validation.primaryClass",
        }),
        assignedClasses: zod_1.z.array(zod_1.z.string(), {
            required_error: "users.validation.assignedClasses",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateCreateTeacher = validateCreateTeacher;
const validateCreateStudent = (data) => {
    const schema = zod_1.z.object({
        username: zod_1.z
            .string({ required_error: "users.validation.username" })
            .min(1, { message: "users.validation.username" }),
        password: zod_1.z
            .string({ required_error: "users.validation.password" })
            .min(1, { message: "users.validation.password" }),
        fullName: zod_1.z
            .string({ required_error: "users.validation.fullName" })
            .min(1, { message: "users.validation.fullName" }),
        phoneNumber: zod_1.z
            .string({ required_error: "users.validation.phoneNumber" })
            .min(1, { message: "users.validation.phoneNumber" }),
        email: zod_1.z
            .string()
            .email({ message: "users.validation.invalid_email" })
            .optional(),
        gender: zod_1.z.enum(["male", "female"], {
            required_error: "users.validation.gender",
        }),
        birthday: zod_1.z
            .string({ required_error: "users.validation.birthday" })
            .min(1, { message: "users.validation.birthday" }),
        address: zod_1.z
            .string({ required_error: "users.validation.address" })
            .min(1, { message: "users.validation.address" }),
        profilePhoto: zod_1.z
            .string({
            required_error: "users.validation.profilePhoto",
        })
            .url({ message: "users.validation.invalid_profilePhoto_url" }),
        status: zod_1.z
            .string({ required_error: "users.validation.status" })
            .min(1, { message: "users.validation.status" }),
        class: zod_1.z
            .string({
            required_error: "users.validation.class",
        })
            .min(1, { message: "users.validation.class" }),
        bio: zod_1.z.string().optional(),
    });
    return schema.parseAsync(data);
};
exports.validateCreateStudent = validateCreateStudent;
const validateCreateParent = (data) => {
    const schema = zod_1.z.object({
        username: zod_1.z
            .string({ required_error: "users.validation.username" })
            .min(1, { message: "users.validation.username" }),
        password: zod_1.z
            .string({ required_error: "users.validation.password" })
            .min(1, { message: "users.validation.password" }),
        fullName: zod_1.z
            .string({ required_error: "users.validation.fullName" })
            .min(1, { message: "users.validation.fullName" }),
        phoneNumber: zod_1.z
            .string({ required_error: "users.validation.phoneNumber" })
            .min(1, { message: "users.validation.phoneNumber" }),
        email: zod_1.z
            .string()
            .email({ message: "users.validation.invalid_email" })
            .optional(),
        status: zod_1.z
            .string({ required_error: "users.validation.status" })
            .min(1, { message: "users.validation.status" }),
        children: zod_1.z
            .array(zod_1.z.string(), {
            required_error: "users.validation.children",
        })
            .min(1, {
            message: "users.validation.children",
        }),
    });
    return schema.parseAsync(data);
};
exports.validateCreateParent = validateCreateParent;
