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
const class_1 = __importDefault(require("../../../models/class"));
const user_1 = require("../../../models/user");
class StudentsService {
    // Get all students with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, class: classId, startDate, dueDate, }) {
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
                // Add class filter if provided
                if (classId && classId !== "all") {
                    query.class = classId;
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
                    // Fetch all students without pagination
                    const data = yield user_1.StudentModel.find(query)
                        .populate("parent", "fullName phoneNumber")
                        .populate("class", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield user_1.StudentModel.find(query)
                    .populate("parent", "fullName phoneNumber")
                    .populate("class", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield user_1.StudentModel.countDocuments(query).exec();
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
                throw new Error("student.errors.failed_to_fetch_students");
            }
        });
    }
    // Get student by ID
    getById(studentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!studentId) {
                    throw new Error("student.errors.student_id_required");
                }
                const student = yield user_1.StudentModel.findById(studentId)
                    .populate("class", "name")
                    .exec();
                if (!student) {
                    throw new Error("student.errors.student_not_found");
                }
                return student;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("student.errors.failed_to_fetch_student");
            }
        });
    }
    // Create a new student
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if username already exists
                const existingUser = yield user_1.StudentModel.findOne({
                    username: body.username,
                });
                if (existingUser) {
                    throw new Error("users.errors.usernameAlreadyExists");
                }
                // Create student
                const student = yield user_1.StudentModel.create(body);
                if (body.class) {
                    yield class_1.default.findByIdAndUpdate(body.class, { $push: { students: student._id } }, { new: true }).exec();
                }
                return student;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("student.errors.failed_to_create_student");
            }
        });
    }
    // Update student by ID
    updateById(studentId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!studentId) {
                    throw new Error("student.errors.student_id_required");
                }
                const existingStudent = yield user_1.StudentModel.findById(studentId).exec();
                if (!existingStudent) {
                    throw new Error("student.errors.student_not_found");
                }
                // Update the class's students if the class has changed
                if (body.class && body.class !== String(existingStudent.class)) {
                    // Remove the student from the previous class
                    if (existingStudent.class) {
                        yield class_1.default.findByIdAndUpdate(existingStudent.class, { $pull: { students: studentId } }, { new: true }).exec();
                    }
                    // Add the student to the new class
                    yield class_1.default.findByIdAndUpdate(body.class, { $push: { students: studentId } }, { new: true }).exec();
                }
                const updatedStudent = yield user_1.StudentModel.findByIdAndUpdate(studentId, { $set: body }, { new: true }).exec();
                if (!updatedStudent) {
                    throw new Error("student.errors.student_not_found");
                }
                return updatedStudent;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("student.errors.failed_to_update_student");
            }
        });
    }
    // Delete student by ID
    deleteById(studentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!studentId) {
                    throw new Error("student.errors.student_id_required");
                }
                // Find the student
                const student = yield user_1.StudentModel.findById(studentId).exec();
                if (!student) {
                    throw new Error("student.errors.student_not_found");
                }
                // Remove the student from the class
                if (student.class) {
                    yield class_1.default.findByIdAndUpdate(student.class, { $pull: { students: studentId } }, { new: true }).exec();
                }
                const deletedStudent = yield user_1.StudentModel.findByIdAndDelete(studentId).exec();
                if (!deletedStudent) {
                    throw new Error("student.errors.student_not_found");
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("student.errors.failed_to_delete_student");
            }
        });
    }
}
exports.default = new StudentsService();
