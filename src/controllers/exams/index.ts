import { NextFunction, Request, Response } from "express";

import ExamsService from "../../services/exams";
import { validateExamBody } from "../../validations/exam";

export const getAllExams = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await ExamsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getExamById = async (
  req: Request<{ examId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { examId } = req.params;

    const data = await ExamsService.getById(examId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createExam = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateExamBody(req.body);

    const data = await ExamsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("exam.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateExamById = async (
  req: Request<{ examId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { examId } = req.params;

    const body = await validateExamBody(req.body);

    const data = await ExamsService.updateById(examId, body);

    res.status(200).json({
      success: true,
      message: req.t("exam.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteExamById = async (
  req: Request<{ examId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { examId } = req.params;

    await ExamsService.deleteById(examId);

    res.status(200).json({
      success: true,
      message: req.t("exam.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
