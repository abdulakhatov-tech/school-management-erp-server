import { NextFunction, Request, Response } from "express";

import ResultsService from "../../services/results";
import { validateResultBody } from "../../validations/result";

export const getAllResults = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await ResultsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getResultById = async (
  req: Request<{ resultId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { resultId } = req.params;

    const data = await ResultsService.getById(resultId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createResult = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateResultBody(req.body);

    const data = await ResultsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("result.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateResultById = async (
  req: Request<{ resultId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { resultId } = req.params;

    const body = await validateResultBody(req.body);

    const data = await ResultsService.updateById(resultId, body);

    res.status(200).json({
      success: true,
      message: req.t("result.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteResultById = async (
  req: Request<{ resultId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { resultId } = req.params;

    await ResultsService.deleteById(resultId);

    res.status(200).json({
      success: true,
      message: req.t("result.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
