import { z } from "zod";

export const validateAnnouncementBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "announcement.validation.name",
    }),
    description: z.string({
      required_error: "announcement.validation.description",
    }),
    date: z.string({
      required_error: "announcement.validation.date",
    }),

    class: z.string().optional(),

    createdBy: z.string({
      required_error: "announcement.validation.createdBy",
    }),

    createdByModel: z.enum(["admin", "super-admin", "teacher"], {
      required_error: "announcement.validation.createdByModel",
      invalid_type_error: "announcement.validation.invalid_createdByModel",
    }),

    status: z.enum(["pending", "approved", "rejected", "finished"], {
      required_error: "announcement.validation.status",
      invalid_type_error: "announcement.validation.invalid_status",
    }),
  });

  return schema.parseAsync(data);
};

