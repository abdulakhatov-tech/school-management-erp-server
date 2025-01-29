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
const announcement_1 = __importDefault(require("../../models/announcement"));
class AnnouncementsService {
    // Get all announcements with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, startDate, dueDate, date, class: ClassN, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                if (search) {
                    query.$or = [{ name: { $regex: search, $options: "i" } }];
                }
                // Add lesson filter
                if (status) {
                    query.status = status;
                }
                if (ClassN && ClassN !== "all") {
                    console.log(ClassN);
                    query.class = ClassN;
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
                    // Fetch all announcements without pagination
                    const data = yield announcement_1.default.find(query)
                        .populate("class", "name")
                        .populate("createdBy", "fullName role")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield announcement_1.default.find(query)
                    .populate("class", "name")
                    .populate("createdBy", "fullName role")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield announcement_1.default.countDocuments(query).exec();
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
                throw new Error("announcement.errors.failed_to_fetch_announcements");
            }
        });
    }
    // Get Announcement by ID
    getById(announcementId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!announcementId) {
                    throw new Error("announcement.errors.announcement_id_required");
                }
                const announcement = yield announcement_1.default.findById(announcementId)
                    .populate("class", "name")
                    .populate("createdBy", "fullName role")
                    .exec();
                if (!announcement) {
                    throw new Error("announcement.errors.announcement_not_found");
                }
                return announcement;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("announcement.errors.failed_to_fetch_announcement");
            }
        });
    }
    // Create a new announcement
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Create announcement
                const data = yield announcement_1.default.create(body);
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("announcement.errors.failed_to_create_announcement");
            }
        });
    }
    // Update announcement by ID
    updateById(announcementId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!announcementId) {
                    throw new Error("announcement.errors.announcement_id_required");
                }
                const updatedAnnouncement = yield announcement_1.default.findByIdAndUpdate(announcementId, { $set: body }, { new: true }).exec();
                if (!updatedAnnouncement) {
                    throw new Error("announcement.errors.announcement_not_found");
                }
                return updatedAnnouncement;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("announcement.errors.failed_to_update_announcement");
            }
        });
    }
    // Delete announcement by ID
    deleteById(announcementId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!announcementId) {
                    throw new Error("announcement.errors.announcement_id_required");
                }
                const deletedAnnouncement = yield announcement_1.default.findByIdAndDelete(announcementId).exec();
                if (!deletedAnnouncement) {
                    throw new Error("announcement.errors.announcement_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("announcement.errors.failed_to_delete_announcement");
            }
        });
    }
}
exports.default = new AnnouncementsService();
