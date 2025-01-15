import { z } from "zod";

export const validateSubjectBody = (data: any) => {
  const schema = z.object({
    name: z
      .string({
        required_error: "subject.validation.name",
      })
      .min(1, { message: "subject.validation.name" }),
    imgUrl: z
      .string({
        required_error: "subject.validation.imgUrl",
      })
      .url({ message: "subject.validation.invalidImgUrl" }),
    description: z
      .string({
        required_error: "subject.validation.description",
      })
      .min(1, { message: "subject.validation.description" }),
    status: z.string({
      required_error: "subject.status_required",
    }),
  });

  return schema.parseAsync(data);
};
