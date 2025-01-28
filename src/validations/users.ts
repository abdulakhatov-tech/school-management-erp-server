import { z } from "zod";

export const validateCreateAdmin = (data: any) => {
  const schema = z.object({
    username: z
      .string({ required_error: "users.validation.username" })
      .min(1, { message: "users.validation.username" }),
    password: z
      .string({ required_error: "users.validation.password" })
      .min(1, { message: "users.validation.password" }),

    fullName: z
      .string({ required_error: "users.validation.fullName" })
      .min(1, { message: "users.validation.fullName" }),
    phoneNumber: z
      .string({ required_error: "users.validation.phoneNumber" })
      .min(1, { message: "users.validation.phoneNumber" }),
    email: z
      .string()
      .email({ message: "users.validation.invalid_email" })
      .optional(),
    gender: z.enum(["male", "female"], {
      required_error: "users.validation.gender",
    }),
    birthday: z
      .string({ required_error: "users.validation.birthday" })
      .min(1, { message: "users.validation.birthday" }),
    address: z
      .string({ required_error: "users.validation.address" })
      .min(1, { message: "users.validation.address" }),
    profilePhoto: z
      .string({
        required_error: "users.validation.profilePhoto",
      })
      .url({ message: "users.validation.invalid_profilePhoto_url" }),
    status: z
      .string({ required_error: "users.validation.status" })
      .min(1, { message: "users.validation.status" }),
    bio: z.string().optional(),
  });

  return schema.parseAsync(data);
};

export const validateCreateTeacher = (data: any) => {
  const schema = z.object({
    username: z
      .string({ required_error: "users.validation.username" })
      .min(1, { message: "users.validation.username" }),
    password: z
      .string({ required_error: "users.validation.password" })
      .min(1, { message: "users.validation.password" }),

    fullName: z
      .string({ required_error: "users.validation.fullName" })
      .min(1, { message: "users.validation.fullName" }),
    phoneNumber: z
      .string({ required_error: "users.validation.phoneNumber" })
      .min(1, { message: "users.validation.phoneNumber" }),
    email: z
      .string()
      .email({ message: "users.validation.invalid_email" })
      .optional(),
    gender: z.enum(["male", "female"], {
      required_error: "users.validation.gender",
    }),
    birthday: z
      .string({ required_error: "users.validation.birthday" })
      .min(1, { message: "users.validation.birthday" }),
    address: z
      .string({ required_error: "users.validation.address" })
      .min(1, { message: "users.validation.address" }),
    profilePhoto: z
      .string({
        required_error: "users.validation.profilePhoto",
      })
      .url({ message: "users.validation.invalid_profilePhoto_url" }),
    status: z
      .string({ required_error: "users.validation.status" })
      .min(1, { message: "users.validation.status" }),
    bio: z.string().optional(),
    subjects: z
      .array(z.string(), {
        required_error: "users.validation.subjects",
      })
      .min(1, { message: "users.validation.subjects" }),
    primaryClass: z
      .string({
        required_error: "users.validation.primaryClass",
      })
      .min(1, {
        message: "users.validation.primaryClass",
      }),
    assignedClasses: z.array(z.string(), {
      required_error: "users.validation.assignedClasses",
    }),
  });

  return schema.parseAsync(data);
};

export const validateCreateStudent = (data: any) => {
  const schema = z.object({
    username: z
      .string({ required_error: "users.validation.username" })
      .min(1, { message: "users.validation.username" }),
    password: z
      .string({ required_error: "users.validation.password" })
      .min(1, { message: "users.validation.password" }),

    fullName: z
      .string({ required_error: "users.validation.fullName" })
      .min(1, { message: "users.validation.fullName" }),
    phoneNumber: z
      .string({ required_error: "users.validation.phoneNumber" })
      .min(1, { message: "users.validation.phoneNumber" }),
    email: z
      .string()
      .email({ message: "users.validation.invalid_email" })
      .optional(),
    gender: z.enum(["male", "female"], {
      required_error: "users.validation.gender",
    }),
    birthday: z
      .string({ required_error: "users.validation.birthday" })
      .min(1, { message: "users.validation.birthday" }),
    address: z
      .string({ required_error: "users.validation.address" })
      .min(1, { message: "users.validation.address" }),
    profilePhoto: z
      .string({
        required_error: "users.validation.profilePhoto",
      })
      .url({ message: "users.validation.invalid_profilePhoto_url" }),
    status: z
      .string({ required_error: "users.validation.status" })
      .min(1, { message: "users.validation.status" }),
    class: z
      .string({
        required_error: "users.validation.class",
      })
      .min(1, { message: "users.validation.class" }),
    bio: z.string().optional(),
  });

  return schema.parseAsync(data);
};

export const validateCreateParent = (data: any) => {
  const schema = z.object({
    username: z
      .string({ required_error: "users.validation.username" })
      .min(1, { message: "users.validation.username" }),
    password: z
      .string({ required_error: "users.validation.password" })
      .min(1, { message: "users.validation.password" }),

    fullName: z
      .string({ required_error: "users.validation.fullName" })
      .min(1, { message: "users.validation.fullName" }),
    phoneNumber: z
      .string({ required_error: "users.validation.phoneNumber" })
      .min(1, { message: "users.validation.phoneNumber" }),
    email: z
      .string()
      .email({ message: "users.validation.invalid_email" })
      .optional(),
    status: z
      .string({ required_error: "users.validation.status" })
      .min(1, { message: "users.validation.status" }),
    children: z
      .array(z.string(), {
        required_error: "users.validation.children",
      })
      .min(1, {
        message: "users.validation.children",
      }),
  });

  return schema.parseAsync(data);
};
