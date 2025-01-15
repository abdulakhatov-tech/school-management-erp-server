import { NextFunction, Request, Response } from "express";

import SubjectsService from "../../services/subjects";
import { validateSubjectBody } from "../../validations/subject";

export const getAllSubjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await SubjectsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubjectById = async (
  req: Request<{ subjectId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subjectId } = req.params;

    const data = await SubjectsService.getById(subjectId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createSubject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateSubjectBody(req.body);

    const data = await SubjectsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("subject.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSubjectById = async (
  req: Request<{ subjectId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subjectId } = req.params;

    const body = await validateSubjectBody(req.body);

    const data = await SubjectsService.updateById(subjectId, body);

    res.status(200).json({
      success: true,
      message: req.t("subject.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSubjectById = async (
  req: Request<{ subjectId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subjectId } = req.params;

    await SubjectsService.deleteById(subjectId);

    res.status(200).json({
      success: true,
      message: req.t("subject.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
