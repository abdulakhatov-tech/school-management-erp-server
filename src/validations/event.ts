import { z } from "zod";

export const validateEvebtBody = (data: any) => {
  const schema = z.object({
    name: z.string({
      required_error: "event.validation.name",
    }),
    description: z.string({
      required_error: "event.validation.description",
    }),
    startDate: z.string({
      required_error: "event.validation.startDate",
    }),
    endDate: z.string({
      required_error: "event.validation.endDate",
    }),

    class: z.string().optional(),

    createdBy: z.string({
      required_error: "event.validation.createdBy",
    }),

    createdByModel: z.enum(["admin", "super-admin", "teacher"], {
      required_error: "event.validation.createdByModel",
      invalid_type_error: "event.validation.invalid_createdByModel",
    }),

    status: z.enum(["pending", "approved", "rejected", "finished"], {
      required_error: "event.validation.status",
      invalid_type_error: "event.validation.invalid_status",
    }),
  });

  return schema.parseAsync(data);
};
