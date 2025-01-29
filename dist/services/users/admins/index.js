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
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("../../../models/user");
class AdminsService {
    // Get all admins with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, startDate, dueDate, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                if (search) {
                    query.$or = [
                        { fullName: { $regex: search, $options: "i" } },
                        { username: { $regex: search, $options: "i" } },
                    ];
                }
                // Add status filter if provided
                if (status) {
                    query.status = status;
                }
                if (!page || !limit) {
                    // Fetch all admins without pagination
                    const data = yield user_1.AdminModel.find(query).exec();
                    return { data };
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
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield user_1.AdminModel.find(query).skip(skip).limit(limit).exec();
                // Count the total number of items
                const total = yield user_1.AdminModel.countDocuments(query).exec();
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
                throw new Error("admin.errors.failed_to_fetch_admins");
            }
        });
    }
    // Get admin by ID
    getById(adminId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!adminId) {
                    throw new Error("admin.errors.admin_id_required");
                }
                const admin = yield user_1.AdminModel.findById(adminId).exec();
                if (!admin) {
                    throw new Error("admin.errors.admin_not_found");
                }
                return admin;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("admin.errors.failed_to_fetch_admin");
            }
        });
    }
    // Create a new admin
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if username already exists
                const existingUser = yield user_1.AdminModel.findOne({
                    username: body.username,
                });
                if (existingUser) {
                    throw new Error("users.errors.usernameAlreadyExists");
                }
                // Create admin
                const admin = yield user_1.AdminModel.create(body);
                return admin;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("admin.errors.failed_to_create_admin");
            }
        });
    }
    // Update admin by ID
    updateById(adminId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!adminId) {
                    throw new Error("admin.errors.admin_id_required");
                }
                const updatedAdmin = yield user_1.AdminModel.findByIdAndUpdate(adminId, { $set: body }, { new: true }).exec();
                if (!updatedAdmin) {
                    throw new Error("admin.errors.admin_not_found");
                }
                return updatedAdmin;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("admin.errors.failed_to_update_admin");
            }
        });
    }
    // Delete admin by ID
    deleteById(adminId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!adminId) {
                    throw new Error("admin.errors.admin_id_required");
                }
                const deletedAdmin = yield user_1.AdminModel.findByIdAndDelete(adminId).exec();
                if (!deletedAdmin) {
                    throw new Error("admin.errors.admin_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("admin.errors.failed_to_delete_admin");
            }
        });
    }
}
exports.default = new AdminsService();
