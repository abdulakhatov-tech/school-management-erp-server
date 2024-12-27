import { z } from "zod";
import { Request, Response, NextFunction } from "express";

import { mapZodErrors } from "../helpers";

// Error handler function
export const apiErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Handle Zod validation errors
  if (error instanceof z.ZodError) {
    const zodErrors = mapZodErrors(error, req);

    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: zodErrors,
    });
  }

  const statusCode = error?.statusCode || 500;
  const message = error?.message || "Internal Server Error";

  return res.status(statusCode).json({
    success: false,
    message: req.t(message),
  });
};
