import { NextFunction, Request, Response } from "express";

import AuthService from "../../services/auth";
import { validateSignIn } from "../../validations/auth";

export const signIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Validating the request body
    const body = await validateSignIn(req.body);

    // Authenticating the user
    const data = await AuthService.authenticateUser(body);

    res.status(200).json({
      success: true,
      message: req.t("auth.success.message"),
      data,
    });
  } catch (error) {
    next(error);
  }
};
