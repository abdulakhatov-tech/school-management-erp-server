import { z } from "zod";

export const validateLessonBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "lesson.validation.name",
    }),
    class: z.string({
      required_error: "lesson.validation.class",
    }),
    teacher: z.string({
      required_error: "lesson.validation.teacher",
    }),
    subject: z.string({
      required_error: "lesson.validation.subject",
    }),
    day: z.string({
      required_error: "lesson.validation.day",
    }),
    startTime: z.string({
      required_error: "lesson.validation.startTime",
    }),
    endTime: z.string({
      required_error: "lesson.validation.endTime",
    }),
  });

  return schema.parseAsync(data);
};
