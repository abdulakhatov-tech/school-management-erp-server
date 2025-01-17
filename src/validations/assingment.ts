import { z } from "zod";

export const validateAssignmentBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "assignment.validation.name",
    }),
    startDate: z.string({
      required_error: "assignment.validation.startDate",
    }),
    dueDate: z.string({
      required_error: "assignment.validation.dueDate",
    }),
    lesson: z.string({
      required_error: "assignment.validation.lesson",
    }),
  });

  return schema.parseAsync(data);
};
