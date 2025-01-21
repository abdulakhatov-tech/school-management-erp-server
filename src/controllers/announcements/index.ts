import { NextFunction, Request, Response } from "express";

import AnnouncementsService from "../../services/announcements";
import { validateAnnouncementBody } from "../../validations/announcement";

export const getAllAnnouncements = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await AnnouncementsService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getAnnouncementById = async (
  req: Request<{ announcementId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { announcementId } = req.params;

    const data = await AnnouncementsService.getById(announcementId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createAnnouncement = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateAnnouncementBody(req.body);

    const data = await AnnouncementsService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("announcement.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAnnouncementById = async (
  req: Request<{ announcementId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { announcementId } = req.params;

    const body = await validateAnnouncementBody(req.body);

    const data = await AnnouncementsService.updateById(announcementId, body);

    res.status(200).json({
      success: true,
      message: req.t("announcement.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAnnouncementById = async (
  req: Request<{ announcementId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { announcementId } = req.params;

    await AnnouncementsService.deleteById(announcementId);

    res.status(200).json({
      success: true,
      message: req.t("announcement.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
