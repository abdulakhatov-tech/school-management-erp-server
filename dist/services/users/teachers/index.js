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
const subject_1 = __importDefault(require("../../../models/subject"));
const user_1 = require("../../../models/user");
class TeachersService {
    // Get all teachers with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, subject, startDate, dueDate, }) {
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
                if (subject && subject !== "all") {
                    query.subjects = { $in: [subject] };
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
                    // Fetch all teachers without pagination
                    const data = yield user_1.TeacherModel.find(query)
                        .populate("primaryClass", "name")
                        .populate("subjects", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield user_1.TeacherModel.find(query)
                    .populate("primaryClass", "name")
                    .populate("subjects", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield user_1.TeacherModel.countDocuments(query).exec();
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
                throw new Error("teacher.errors.failed_to_fetch_teachers");
            }
        });
    }
    // Get teacher by ID
    getById(teacherId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!teacherId) {
                    throw new Error("teacher.errors.teacher_id_required");
                }
                const teacher = yield user_1.TeacherModel.findById(teacherId).exec();
                if (!teacher) {
                    throw new Error("teacher.errors.teacher_not_found");
                }
                return teacher;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("teacher.errors.failed_to_fetch_teacher");
            }
        });
    }
    // Create a new teacher
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if username already exists
                const existingUser = yield user_1.TeacherModel.findOne({
                    username: body.username,
                });
                if (existingUser) {
                    throw new Error("users.errors.usernameAlreadyExists");
                }
                // Create teacher
                const teacher = yield user_1.TeacherModel.create(body);
                yield subject_1.default.findByIdAndUpdate(body.subject, // The subject ID passed in the body
                {
                    $push: { teachers: teacher._id }, // Add the new teacher ID to the teachers field
                }, { new: true });
                return teacher;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("teacher.errors.failed_to_create_teacher");
            }
        });
    }
    // Update teacher by ID
    updateById(teacherId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!teacherId) {
                    throw new Error("teacher.errors.teacher_id_required");
                }
                const updatedteacher = yield user_1.TeacherModel.findByIdAndUpdate(teacherId, { $set: body }, { new: true }).exec();
                if (!updatedteacher) {
                    throw new Error("teacher.errors.teacher_not_found");
                }
                if (body.subject) {
                    // Remove teacher from previous subject (if any)
                    yield subject_1.default.updateMany({ teachers: teacherId }, {
                        $pull: { teachers: teacherId }, // Remove teacher ID from previous subjects
                    });
                    // Add teacher to the new subject
                    yield subject_1.default.findByIdAndUpdate(body.subject, // The new subject ID
                    {
                        $push: { teachers: teacherId }, // Add the teacher ID to the new subject
                    }, { new: true });
                }
                return updatedteacher;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("teacher.errors.failed_to_update_teacher");
            }
        });
    }
    // Delete teacher by ID
    deleteById(teacherId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!teacherId) {
                    throw new Error("teacher.errors.teacher_id_required");
                }
                const deletedteacher = yield user_1.TeacherModel.findByIdAndDelete(teacherId).exec();
                if (!deletedteacher) {
                    throw new Error("teacher.errors.teacher_not_found");
                }
                yield subject_1.default.updateMany({ teachers: teacherId }, {
                    $pull: { teachers: teacherId }, // Remove teacher ID from subjects
                });
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("teacher.errors.failed_to_delete_teacher");
            }
        });
    }
}
exports.default = new TeachersService();
