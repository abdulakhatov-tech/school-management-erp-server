import { NextFunction, Request, Response } from "express";

import ClassesService from "../../services/classes";

export const getAllClasses = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await ClassesService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};
