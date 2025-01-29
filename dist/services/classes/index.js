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
const class_1 = __importDefault(require("../../models/class"));
class ClassesService {
    // Get all classes with pagination, search, and status filtering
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
                    // Fetch all classes without pagination
                    const data = yield class_1.default.find(query)
                        .populate("teacher", "fullName")
                        .populate("room", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield class_1.default.find(query)
                    .populate("teacher", "fullName")
                    .populate("room", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield class_1.default.countDocuments(query).exec();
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
                throw new Error("class.errors.failed_to_fetch_classes");
            }
        });
    }
    // Get class by ID
    getById(classId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!classId) {
                    throw new Error("class.errors.class_id_required");
                }
                const data = yield class_1.default.findById(classId)
                    .populate("teacher", "fullName")
                    .populate("room", "name")
                    .populate("students", "fullName")
                    .exec();
                if (!data) {
                    throw new Error("class.errors.class_not_found");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("class.errors.failed_to_fetch_class");
            }
        });
    }
    // Create a new class
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if name already exists
                const existingClass = yield class_1.default.findOne({
                    name: body.name,
                });
                if (existingClass) {
                    throw new Error("class.errors.nameAlreadyExists");
                }
                // Create class
                const data = yield class_1.default.create(body);
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("class.errors.failed_to_create_class");
            }
        });
    }
    // Update class by ID
    updateById(classId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!classId) {
                    throw new Error("class.errors.class_id_required");
                }
                const updatedClass = yield class_1.default.findByIdAndUpdate(classId, { $set: body }, { new: true }).exec();
                if (!updatedClass) {
                    throw new Error("class.errors.class_not_found");
                }
                return updatedClass;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("class.errors.failed_to_update_class");
            }
        });
    }
    // Delete class by ID
    deleteById(classId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!classId) {
                    throw new Error("class.errors.class_id_required");
                }
                const deletedClass = yield class_1.default.findByIdAndDelete(classId).exec();
                if (!deletedClass) {
                    throw new Error("class.errors.class_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("class.errors.failed_to_delete_class");
            }
        });
    }
}
exports.default = new ClassesService();
