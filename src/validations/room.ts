import { z } from "zod";

export const validateRoomBody = (data: any) => {
  const schema = z.object({
    name: z.string({ required_error: "room.validation.roomNameRequired" }),
    capacity: z.number({ required_error: "room.validation.capacityRequired" }),
  });

  return schema.parseAsync(data);
};
