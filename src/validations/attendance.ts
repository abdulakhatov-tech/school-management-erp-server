import { z } from "zod";

export const validateAttendanceBody = (data: any) => {
  const schema = z.array(
    z.object({
      date: z.string({
        required_error: "attendance.validation.date",
      }),
      present: z.boolean({
        required_error: "attendance.validation.present",
      }),
      late: z.boolean({
        required_error: "attendance.validation.late",
      }),
      minutesLate: z.number({
        required_error: "attendance.validation.minutesLate",
      }),
      student: z.string({
        required_error: "attendance.validation.student",
      }),
      lesson: z.string({
        required_error: "attendance.validation.lesson",
      }),
      class: z.string({
        required_error: "attendance.validation.class",
      }),
    })
  );

  return schema.parseAsync(data);
};
