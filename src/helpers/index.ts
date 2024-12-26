import { z } from "zod";
import { Request } from "express";

// Helper function to map Zod errors
export const mapZodErrors = (
  error: z.ZodError,
  req: Request
): Record<string, string> => {
  return error.errors.reduce((acc, err) => {
    const fieldPath = err.path.join(".");
    acc[fieldPath] = req.t(err.message);
    return acc;
  }, {} as Record<string, string>);
};
