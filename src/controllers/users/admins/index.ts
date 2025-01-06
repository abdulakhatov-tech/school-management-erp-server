import { NextFunction, Request, Response } from "express";

import AdminsService from "../../../services/users/admins";
import { validateCreateAdmin } from "../../../validations/users";

export const getAllAdmins = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await AdminsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminById = async (
  req: Request<{ adminId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { adminId } = req.params;

    const data = await AdminsService.getById(adminId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateCreateAdmin(req.body);

    const data = await AdminsService.create(body);

    res.status(201).json({
      success: true,
      message: req.t("admin.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminById = async (
  req: Request<{ adminId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { adminId } = req.params;
    const body = await validateCreateAdmin(req.body);

    const data = await AdminsService.updateById(adminId, body);

    res.status(200).json({
      success: true,
      message: req.t("admin.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAdminById = async (
  req: Request<{ adminId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { adminId } = req.params;

    await AdminsService.deleteById(adminId);

    res.status(200).json({
      success: true,
      message: req.t("admin.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
