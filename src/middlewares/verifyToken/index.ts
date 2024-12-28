import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

// Token verification middleware
export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    throw new Error("Token is required!");
  }

  jwt.verify(
    token,
    process.env.JWT_SECRET as string,
    (err: any, decoded: any) => {
      if (err) {
        return res.status(403).json({
          status: "error",
          message: "Invalid or expired token",
        });
      }

      // Attaching decoded token to req.user
      if (decoded) {
        req.user = decoded; // Attaching the decoded payload to the request
      }
      next();
    }
  );
};
