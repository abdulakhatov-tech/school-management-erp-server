import { NextFunction, Request, Response } from "express";

import AssignmentsService from "../../services/assignments";
import { validateAssignmentBody } from "../../validations/assingment";

export const getAllAssignments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await AssignmentsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getAssignmentById = async (
  req: Request<{ assignmentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    const data = await AssignmentsService.getById(assignmentId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createAssignment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateAssignmentBody(req.body);

    const data = await AssignmentsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("assignment.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAssignmentById = async (
  req: Request<{ assignmentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    const body = await validateAssignmentBody(req.body);

    const data = await AssignmentsService.updateById(assignmentId, body);

    res.status(200).json({
      success: true,
      message: req.t("assignment.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAssignmentById = async (
  req: Request<{ assignmentId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { assignmentId } = req.params;

    await AssignmentsService.deleteById(assignmentId);

    res.status(200).json({
      success: true,
      message: req.t("assignment.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
