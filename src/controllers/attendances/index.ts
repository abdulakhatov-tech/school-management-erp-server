import { NextFunction, Request, Response } from "express";

import AttendancesService from "../../services/attendances";
import { validateAttendanceBody } from "../../validations/attendance";

export const getAllAttendances = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await AttendancesService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getAttendanceById = async (
  req: Request<{ attendanceId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { attendanceId } = req.params;

    const data = await AttendancesService.getById(attendanceId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateAttendanceBody(req.body);

    const data = await AttendancesService.createMany(body);

    res.status(200).json({
      success: true,
      message: req.t("attendance.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAttendanceById = async (
  req: Request<{ attendanceId: string }>,
  res: Response,
  next: NextFunction
) => {};

export const deleteAttendanceById = async (
  req: Request<{ attendanceId: string }>,
  res: Response,
  next: NextFunction
) => {};
