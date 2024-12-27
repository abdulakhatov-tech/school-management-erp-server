import { NextFunction, Request, Response } from "express";

import AnalyticsService from "../../services/analytics";

export const getAnalytics = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { date } = req.query;

    if (!date) {
      throw new Error("Date query parameter is required");
    }

    const data = await AnalyticsService.getAnalytics(date as string);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};
