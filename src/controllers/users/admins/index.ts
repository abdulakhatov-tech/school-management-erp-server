import { NextFunction, Request, Response } from "express";

import AdminsService from "../../../services/users/admins";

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
) => {};

export const createAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {};

export const updateAdminById = async (
  req: Request<{ adminId: string }>,
  res: Response,
  next: NextFunction
) => {};

export const deleteAdminById = async (
  req: Request<{ adminId: string }>,
  res: Response,
  next: NextFunction
) => {};
