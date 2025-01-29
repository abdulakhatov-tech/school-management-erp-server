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
class ParentsService {
    // Get all parents with pagination, serach, and status filtering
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
                if (!page || !limit) {
                    // Fetch all parents without pagination
                    const data = yield user_1.ParentModel.find(query).exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield user_1.ParentModel.find(query)
                    .populate("children", "fullName")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield user_1.ParentModel.countDocuments(query).exec();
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
                throw new Error("parent.errors.failed_to_fetch_parents");
            }
        });
    }
    // Get Parent by ID
    getById(parentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!parentId) {
                    throw new Error("parent.errors.parent_id_required");
                }
                const parent = yield user_1.ParentModel.findById(parentId)
                    .populate("children", "fullName")
                    .exec();
                if (!parent) {
                    throw new Error("parent.errors.parent_not_found");
                }
                return parent;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("parent.errors.failed_to_fetch_parent");
            }
        });
    }
    // Create a new parent
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if username already exists
                const existingUser = yield user_1.ParentModel.findOne({
                    username: body.username,
                });
                if (existingUser) {
                    throw new Error("users.errors.usernameAlreadyExists");
                }
                // Create parent
                const parent = yield user_1.ParentModel.create(body);
                // Updating related student records
                if (body.children && body.children.length > 0) {
                    yield user_1.StudentModel.updateMany({ _id: { $in: body.children } }, { parent: parent._id });
                }
                return parent;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("parent.errors.failed_to_create_parent");
            }
        });
    }
    // Update parent by ID
    updateById(parentId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!parentId) {
                    throw new Error("parent.errors.parent_id_required");
                }
                const updatedParent = yield user_1.ParentModel.findByIdAndUpdate(parentId, { $set: body }, { new: true }).exec();
                if (!updatedParent) {
                    throw new Error("parent.errors.parent_not_found");
                }
                // Updating related student records
                if (body.children && body.children.length > 0) {
                    yield user_1.StudentModel.updateMany({ _id: { $in: body.children } }, { parent: updatedParent._id });
                }
                return updatedParent;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("parent.errors.failed_to_update_parent");
            }
        });
    }
    // Delete parent by ID
    deleteById(parentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!parentId) {
                    throw new Error("parent.errors.parent_id_required");
                }
                const deletedParent = yield user_1.ParentModel.findByIdAndDelete(parentId).exec();
                if (!deletedParent) {
                    throw new Error("parent.errors.parent_not_found");
                }
                // Remove parent reference from students
                yield user_1.StudentModel.updateMany({ parent: parentId }, { $set: { parent: null } });
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("parent.errors.failed_to_delete_parent");
            }
        });
    }
}
exports.default = new ParentsService();
