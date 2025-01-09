import { NextFunction, Request, Response } from "express";

import TeachersService from "../../../services/users/teachers";
import { validateCreateTeacher } from "../../../validations/users";

export const getAllTeachers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await TeachersService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getTeacherById = async (
  req: Request<{ teacherId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherId } = req.params;

    const data = await TeachersService.getById(teacherId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createTeacher = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateCreateTeacher(req.body);

    const data = await TeachersService.create(body);

    res.status(201).json({
      success: true,
      message: req.t("teacher.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTeacherById = async (
  req: Request<{ teacherId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherId } = req.params;
    const body = await validateCreateTeacher(req.body);

    const data = await TeachersService.updateById(teacherId, body);

    res.status(200).json({
      success: true,
      message: req.t("teacher.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTeacherById = async (
  req: Request<{ teacherId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teacherId } = req.params;

    await TeachersService.deleteById(teacherId);

    res.status(200).json({
      success: true,
      message: req.t("teacher.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
