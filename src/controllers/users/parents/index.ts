import { NextFunction, Request, Response } from "express";

import ParentsService from "../../../services/users/parents";
import { validateCreateParent } from "../../../validations/users";

export const getAllParents = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await ParentsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getParentById = async (
  req: Request<{ parentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { parentId } = req.params;

    const data = await ParentsService.getById(parentId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createParent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateCreateParent(req.body);

    const data = await ParentsService.create(body);

    res.status(201).json({
      success: true,
      message: req.t("parent.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateParentById = async (
  req: Request<{ parentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { parentId } = req.params;
    const body = await validateCreateParent(req.body);

    const data = await ParentsService.updateById(parentId, body);

    res.status(200).json({
      success: true,
      message: req.t("parent.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteParentById = async (
  req: Request<{ parentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { parentId } = req.params;

    await ParentsService.deleteById(parentId);

    res.status(200).json({
      success: true,
      message: req.t("parent.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
