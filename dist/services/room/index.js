"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const room_1 = __importDefault(require("../../models/room"));
class RoomsService {
    // Get all rooms with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, }) {
            try {
                // Build the query object
                const query = {};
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
                    const data = yield room_1.default.find(query).exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield room_1.default.find(query).skip(skip).limit(limit).exec();
                // Count the total number of items
                const total = yield room_1.default.countDocuments(query).exec();
                return {
                    data,
                    meta: {
                        total,
                        skip,
                        limit,
                    },
                };
            }
            catch (error) {
                throw new Error("room.errors.failed_to_fetch_rooms");
            }
        });
    }
    // Get room by ID
    getById(roomId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!roomId) {
                    throw new Error("room.errors.room_id_required");
                }
                const room = yield room_1.default.findById(roomId).exec();
                if (!room) {
                    throw new Error("room.errors.room_not_found");
                }
                return room;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("room.errors.failed_to_fetch_room");
            }
        });
    }
    // Create a new room
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if name already exists
                const existingRoom = yield room_1.default.findOne({
                    name: body.name,
                });
                if (existingRoom) {
                    throw new Error("room.errors.nameAlreadyExists");
                }
                // Create room
                const room = yield room_1.default.create(body);
                return room;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("room.errors.failed_to_create_room");
            }
        });
    }
    // Update room by ID
    updateById(roomId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!roomId) {
                    throw new Error("room.errors.room_id_required");
                }
                const updatedRoom = yield room_1.default.findByIdAndUpdate(roomId, { $set: body }, { new: true }).exec();
                if (!updatedRoom) {
                    throw new Error("room.errors.room_not_found");
                }
                return updatedRoom;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("room.errors.failed_to_update_room");
            }
        });
    }
    // Delete room by ID
    deleteById(roomId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!roomId) {
                    throw new Error("room.errors.room_id_required");
                }
                const deletedRoom = yield room_1.default.findByIdAndDelete(roomId).exec();
                if (!deletedRoom) {
                    throw new Error("room.errors.room_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("room.errors.failed_to_delete_room");
            }
        });
    }
}
exports.default = new RoomsService();
