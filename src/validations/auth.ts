import { z } from "zod";

export const validateSignIn = (data: any) => {
  const schema = z.object({
    username: z
      .string({
        required_error: "auth.validation.username",
      })
      .min(1, { message: "auth.validation.username" }),
    password: z
      .string({ required_error: "auth.validation.password" })
      .min(1, { message: "auth.validation.password" }),
    sessionType: z.enum(["rememberMe"]).optional(),
  });

  return schema.parseAsync(data);
};
