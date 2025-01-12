import { NextFunction, Request, Response } from "express";

import ClassesService from "../../services/classes";
import { validateClassBody } from "../../validations/class";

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

export const getClassById = async (
  req: Request<{ classId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    const data = await ClassesService.getById(classId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createClass = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateClassBody(req.body);

    const data = await ClassesService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("class.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateClassById = async (
  req: Request<{ classId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    const body = await validateClassBody(req.body);

    const data = await ClassesService.updateById(classId, body);

    res.status(200).json({
      success: true,
      message: req.t("class.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteClassById = async (
  req: Request<{ classId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;

    await ClassesService.deleteById(classId);

    res.status(200).json({
      success: true,
      message: req.t("class.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
