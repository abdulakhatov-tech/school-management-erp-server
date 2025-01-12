import { NextFunction, Request, Response } from "express";

import RoomService from "../../services/room";
import { validateRoomBody } from "../../validations/room";

export const getAllRooms = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await RoomService.getAll(req.query);

    res.status(200).json({
      success: true,
      message: "ok",
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

export const getRoomById = async (
  req: Request<{ roomId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { roomId } = req.params;

    const data = await RoomService.getById(roomId);

    res.status(200).json({
      success: true,
      message: "ok",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createRoom = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = await validateRoomBody(req.body);

    const data = await RoomService.create(body);

    res.status(200).json({
      success: true,
      message: req.t("room.success.created"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateRoomById = async (
  req: Request<{ roomId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { roomId } = req.params;

    const body = await validateRoomBody(req.body);

    const data = await RoomService.updateById(roomId, body);

    res.status(200).json({
      success: true,
      message: req.t("rooom.success.updated"),
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteRoom = async (
  req: Request<{ roomId: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { roomId } = req.params;

    await RoomService.deleteById(roomId);

    res.status(200).json({
      success: true,
      message: req.t("room.success.deleted"),
    });
  } catch (error) {
    next(error);
  }
};
