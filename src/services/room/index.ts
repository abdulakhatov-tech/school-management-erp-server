import { TMeta } from "../../interfaces/meta";
import { IRoom } from "../../interfaces/room";
import RoomModel from "../../models/room";
import { CreatePropsI, QueryParamsPropsI } from "./interface";

class RoomsService {
  // Get all rooms with pagination, search, and status filtering
  public async getAll({
    page,
    limit,
    search,
    status,
  }: QueryParamsPropsI): Promise<{
    data: IRoom[];
    meta?: TMeta;
  }> {
    try {
      // Build the query object
      const query: any = {};

      // Add search criteria if provided
      if (search) {
        query.$or = [{ name: { $regex: search, $options: "i" } }];
      }

      // Add status filter if provided
      if (status) {
        query.status = status;
      }

      if (!page || !limit) {
        // Fetch all rooms without pagination
        const data = await RoomModel.find(query).exec();
        return { data };
      }

      // Pagination logic
      const skip = (page - 1) * limit;
      const data = await RoomModel.find(query).skip(skip).limit(limit).exec();

      // Count the total number of items
      const total = await RoomModel.countDocuments(query).exec();

      return {
        data,
        meta: {
          total,
          skip,
          limit,
        },
      };
    } catch (error) {
      throw new Error("room.errors.failed_to_fetch_rooms");
    }
  }

  // Get room by ID
  public async getById(roomId: string): Promise<IRoom> {
    try {
      if (!roomId) {
        throw new Error("room.errors.room_id_required");
      }

      const room = await RoomModel.findById(roomId).exec();

      if (!room) {
        throw new Error("room.errors.room_not_found");
      }

      return room;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("room.errors.failed_to_fetch_room");
    }
  }

  // Create a new room
  public async create(body: CreatePropsI): Promise<IRoom> {
    try {
      // Check if name already exists
      const existingRoom = await RoomModel.findOne({
        name: body.name,
      });

      if (existingRoom) {
        throw new Error("room.errors.nameAlreadyExists");
      }

      // Create room
      const room = await RoomModel.create(body);

      return room;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("room.errors.failed_to_create_room");
    }
  }

  // Update room by ID
  public async updateById(roomId: string, body: CreatePropsI): Promise<IRoom> {
    try {
      if (!roomId) {
        throw new Error("room.errors.room_id_required");
      }

      const updatedRoom = await RoomModel.findByIdAndUpdate(
        roomId,
        { $set: body },
        { new: true }
      ).exec();

      if (!updatedRoom) {
        throw new Error("room.errors.room_not_found");
      }

      return updatedRoom;
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("room.errors.failed_to_update_room");
    }
  }

  // Delete room by ID
  public async deleteById(roomId: string): Promise<void> {
    try {
      if (!roomId) {
        throw new Error("room.errors.room_id_required");
      }

      const deletedRoom = await RoomModel.findByIdAndDelete(roomId).exec();

      if (!deletedRoom) {
        throw new Error("room.errors.room_not_found");
      }
    } catch (error) {
      throw error instanceof Error
        ? error
        : new Error("room.errors.failed_to_delete_room");
    }
  }
}

export default new RoomsService();
