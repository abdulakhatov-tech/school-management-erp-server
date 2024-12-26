import { z } from "zod";
import { Request, Response, NextFunction } from "express";
import { CustomError } from "../interfaces/general";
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

  const statusCode = (error as CustomError)?.statusCode || 500;
  const message = (error as CustomError)?.message || "Internal Server Error";

  return res.status(statusCode).json({
    success: false,
    message: req.t(message),
  });
};
