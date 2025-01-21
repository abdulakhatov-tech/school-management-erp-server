import { NextFunction, Request, Response } from "express";

import EventsService from "../../services/events";
import { validateEvebtBody } from "../../validations/event";

export const getAllEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await EventsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (
  req: Request<{ eventId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { eventId } = req.params;

    const data = await EventsService.getById(eventId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createEvent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateEvebtBody(req.body);

    const data = await EventsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("event.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEventById = async (
  req: Request<{ eventId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { eventId } = req.params;

    const body = await validateEvebtBody(req.body);

    const data = await EventsService.updateById(eventId, body);

    res.status(200).json({
      success: true,
      message: req.t("event.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEventById = async (
  req: Request<{ eventId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { eventId } = req.params;

    await EventsService.deleteById(eventId);

    res.status(200).json({
      success: true,
      message: req.t("event.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
