import { z } from "zod";

export const validateClassBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "class.validation.name",
    }),
    status: z.string({
      required_error: "class.validation.status",
    }),
    teacher: z.string({
      required_error: "class.validation.teacher",
    }),
    room: z.string({
      required_error: "class.validation.room",
    }),
  });

  return schema.parseAsync(data);
};
