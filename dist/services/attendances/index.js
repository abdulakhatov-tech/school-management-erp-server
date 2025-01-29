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
const mongoose_1 = require("mongoose");
const attendance_1 = __importDefault(require("../../models/attendance"));
const user_1 = require("../../models/user");
const lesson_1 = __importDefault(require("../../models/lesson"));
class AttendancesService {
    // Get all attendances with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, lesson, class: className, startDate, dueDate, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                // if (search) {
                //   query.$or = [
                //     { "student.fullName": { $regex: search.toString(), $options: "i" } },
                //   ];
                // }
                let data;
                // Add lesson filter
                if (lesson && lesson !== "all") {
                    query.lesson = lesson;
                }
                // Add lesson filter
                if (className && className !== "all") {
                    query.class = className;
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
                    // Fetch all attendances without pagination
                    data = yield attendance_1.default.find(query)
                        .populate("lesson", "name")
                        .populate("student", "fullName")
                        .populate("class", "name")
                        .exec();
                    if (search) {
                        const searchString = String(search); // Convert to string
                        console.log("Search String for Regex:", searchString); // Log for debugging
                        // Filter data by student full name
                        data = data.filter((attendance) => {
                            var _a, _b;
                            return (_b = (_a = attendance.student) === null || _a === void 0 ? void 0 : _a.fullName) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(searchString.toLowerCase());
                        });
                    }
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                data = yield attendance_1.default.find(query)
                    .populate("lesson", "name")
                    .populate("student", "fullName")
                    .populate("class", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                if (search) {
                    const searchString = String(search); // Convert to string
                    // Filter data by student full name
                    data = data.filter((attendance) => {
                        var _a, _b;
                        return (_b = (_a = attendance.student) === null || _a === void 0 ? void 0 : _a.fullName) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(searchString.toLowerCase());
                    });
                }
                // Count the total number of items
                const total = yield attendance_1.default.countDocuments(query).exec();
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
                throw new Error("attendance.errors.failed_to_fetch_attendances");
            }
        });
    }
    // Get attendance by ID
    getById(attendanceId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!attendanceId) {
                    throw new Error("attendance.errors.attendance_id_required");
                }
                const attendance = yield attendance_1.default.findById(attendanceId)
                    .populate("class", "name")
                    .populate("createdBy", "fullName role")
                    .exec();
                if (!attendance) {
                    throw new Error("attendance.errors.attendance_not_found");
                }
                return attendance;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("attendance.errors.failed_to_fetch_attendance");
            }
        });
    }
    // Create a new attendance
    createMany(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const mappedBody = body.map((item) => (Object.assign(Object.assign({}, item), { student: new mongoose_1.Types.ObjectId(item.student), lesson: new mongoose_1.Types.ObjectId(item.lesson), class: new mongoose_1.Types.ObjectId(item.class) })));
                // Create attendance
                const data = yield attendance_1.default.insertMany(mappedBody);
                const attendanceIds = data.map((item) => item._id); // Extract created attendance IDs
                yield Promise.all(mappedBody.map((item, index) => __awaiter(this, void 0, void 0, function* () {
                    yield user_1.StudentModel.findByIdAndUpdate(item.student, {
                        $push: { attendances: attendanceIds[index] }, // Push the corresponding attendance ID
                    }, { new: true } // Return the updated document
                    );
                })));
                // Update Lesson's attendances field
                yield Promise.all(mappedBody.map((item, index) => __awaiter(this, void 0, void 0, function* () {
                    yield lesson_1.default.findByIdAndUpdate(item.lesson, {
                        $push: { attendances: attendanceIds[index] }, // Push the corresponding attendance ID
                    }, { new: true });
                })));
                return data.map((item) => item.toObject());
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("attendance.errors.failed_to_create_attendance");
            }
        });
    }
    // Update attendance by ID
    updateById() {
        return __awaiter(this, void 0, void 0, function* () { });
    }
    deleteById() {
        return __awaiter(this, void 0, void 0, function* () { });
    }
}
exports.default = new AttendancesService();
