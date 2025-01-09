import { NextFunction, Request, Response } from "express";

import StudentsService from "../../../services/users/students";
import { validateCreateStudent } from "../../../validations/users";

export const getAllStudents = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await StudentsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getStudentById = async (
  req: Request<{ studentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId } = req.params;

    const data = await StudentsService.getById(studentId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateCreateStudent(req.body);

    const data = await StudentsService.create(body);

    res.status(201).json({
      success: true,
      message: req.t("student.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateStudentById = async (
  req: Request<{ studentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId } = req.params;
    const body = await validateCreateStudent(req.body);

    const data = await StudentsService.updateById(studentId, body);

    res.status(200).json({
      success: true,
      message: req.t("student.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteStudentById = async (
  req: Request<{ studentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId } = req.params;

    await StudentsService.deleteById(studentId);

    res.status(200).json({
      success: true,
      message: req.t("student.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
