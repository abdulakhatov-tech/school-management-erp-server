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
const event_1 = __importDefault(require("../../models/event"));
class EventsService {
    // Get all events with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, startDate, dueDate, date, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                if (search) {
                    query.$or = [{ name: { $regex: search, $options: "i" } }];
                }
                // Add status filter
                if (status) {
                    query.status = status;
                }
                // Add date range filter if provided
                if (startDate || dueDate) {
                    query.createdAt = {};
                    if (startDate) {
                        query.createdAt.$gte = new Date(startDate); // Start date filter
                    }
                    if (dueDate) {
                        query.createdAt.$lte = new Date(dueDate); // End date filter
                    }
                }
                if (date) {
                    query.createdAt = {
                        $lte: new Date(date),
                    };
                }
                if (!page || !limit) {
                    // Fetch all events without pagination
                    const data = yield event_1.default.find(query)
                        .populate("class", "name")
                        .populate("createdBy", "fullName role")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield event_1.default.find(query)
                    .populate("class", "name")
                    .populate("createdBy", "fullName role")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield event_1.default.countDocuments(query).exec();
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
                throw new Error("event.errors.failed_to_fetch_events");
            }
        });
    }
    // Get event by ID
    getById(eventId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!eventId) {
                    throw new Error("event.errors.event_id_required");
                }
                const event = yield event_1.default.findById(eventId)
                    .populate("class", "name")
                    .populate("createdBy", "fullName role")
                    .exec();
                if (!event) {
                    throw new Error("event.errors.event_not_found");
                }
                return event;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("event.errors.failed_to_fetch_event");
            }
        });
    }
    // Create a new event
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Create event
                const data = yield event_1.default.create(body);
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("event.errors.failed_to_create_event");
            }
        });
    }
    // Update event by ID
    updateById(eventId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!eventId) {
                    throw new Error("event.errors.event_id_required");
                }
                const updatedEvent = yield event_1.default.findByIdAndUpdate(eventId, { $set: body }, { new: true }).exec();
                if (!updatedEvent) {
                    throw new Error("event.errors.event_not_found");
                }
                return updatedEvent;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("event.errors.failed_to_update_event");
            }
        });
    }
    // Delete event by ID
    deleteById(eventId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!eventId) {
                    throw new Error("event.errors.event_id_required");
                }
                const deletedEvent = yield event_1.default.findByIdAndDelete(eventId).exec();
                if (!deletedEvent) {
                    throw new Error("event.errors.event_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("event.errors.failed_to_delete_event");
            }
        });
    }
}
exports.default = new EventsService();
