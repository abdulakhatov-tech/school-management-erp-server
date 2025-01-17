import { z } from "zod";

export const validateExamBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "exam.validation.name",
    }),
    startTime: z.string({
      required_error: "exam.validation.startTime",
    }),
    endTime: z.string({
      required_error: "exam.validation.endTime",
    }),
    lesson: z.string({
      required_error: "exam.validation.lesson",
    }),
  });

  return schema.parseAsync(data);
};
