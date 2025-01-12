import { z } from "zod";

export const validateClassBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "class_form.name_required",
    }),
    status: z.string({
      required_error: "class_form.status_required",
    }),
    teacher: z.string({
      required_error: "class_form.teacher_required",
    }),
    room: z.string({
      required_error: "class_form.room_required",
    }),
    grade: z.string({
      required_error: "class_form.grade_required",
    }),
  });

  return schema.parseAsync(data);
};
