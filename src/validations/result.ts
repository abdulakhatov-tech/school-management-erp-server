import { z } from "zod";

export const validateResultBody = (data: any) => {
  const schema = z.object({
    score: z
      .number({
        required_error: "result.validation.score",
        invalid_type_error: "result.validation.score.invalidType",
      })
      .min(0, "result.validation.score.min")
      .max(100, "result.validation.score.max"),
    description: z
      .string({
        required_error: "result.validation.description",
      })
      .min(1, {
        message: "result.validation.description",
      }),
    student: z
      .string({
        required_error: "result.validation.student",
      })
      .min(1, "result.validation.student"),
    class: z
      .string({
        required_error: "result.validation.class",
      })
      .min(1, "result.validation.class"),
    exam: z.string().optional(),
    assignment: z.string().optional(),
  });

  return schema.parseAsync(data);
};
