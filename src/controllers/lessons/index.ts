import { NextFunction, Request, Response } from "express";

import LessonsService from "../../services/lessons";
import { validateLessonBody } from "../../validations/lesson";

export const getAllLessons = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await LessonsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getClassLessons = async (
  req: Request<{ classId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { classId } = req.params;
    const data = await LessonsService.getByClassId(classId);
    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getTeacherLessons = async (
  req: Request<{ teacherId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const query = req.query
    const { teacherId } = req.params;
    const data = await LessonsService.getByTeacherId(teacherId, query);
    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getLessonById = async (
  req: Request<{ lessonId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    const data = await LessonsService.getById(lessonId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createLesson = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateLessonBody(req.body);

    const data = await LessonsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("lesson.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateLessonById = async (
  req: Request<{ lessonId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    const body = await validateLessonBody(req.body);

    const data = await LessonsService.updateById(lessonId, body);

    res.status(200).json({
      success: true,
      message: req.t("lesson.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteLessonById = async (
  req: Request<{ lessonId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { lessonId } = req.params;

    await LessonsService.deleteById(lessonId);

    res.status(200).json({
      success: true,
      message: req.t("lesson.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
