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
const assignment_1 = __importDefault(require("../../models/assignment"));
const lesson_1 = __importDefault(require("../../models/lesson"));
class AssignmentsService {
    // Get all assignments with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, lesson, startDate, dueDate, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                if (search) {
                    query.$or = [{ name: { $regex: search, $options: "i" } }];
                }
                // Add lesson filter if provided and not "all"
                if (lesson && lesson !== "all") {
                    query.lesson = lesson;
                }
                // Handle startDate and dueDate filtering
                if (startDate && startDate.trim() !== "") {
                    query.startDate = { $gte: new Date(startDate) };
                }
                if (dueDate && dueDate.trim() !== "") {
                    query.dueDate = { $lte: new Date(dueDate) };
                }
                if (!page || !limit) {
                    // Fetch all assignments without pagination
                    const data = yield assignment_1.default.find(query)
                        .populate("lesson", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield assignment_1.default.find(query)
                    .populate("lesson", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield assignment_1.default.countDocuments(query).exec();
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
                throw new Error("assignment.errors.failed_to_fetch_assignments");
            }
        });
    }
    // Get assignment by ID
    getById(assignmentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!assignmentId) {
                    throw new Error("assignment.errors.assignment_id_required");
                }
                const data = yield assignment_1.default.findById(assignmentId)
                    .populate("lesson", "name")
                    .exec();
                if (!data) {
                    throw new Error("assignment.errors.assignment_not_found");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("assignment.errors.failed_to_fetch_assignment");
            }
        });
    }
    // Create a new assignment
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if name already exists
                const existingAssignment = yield assignment_1.default.findOne({
                    name: body.name,
                });
                if (existingAssignment) {
                    throw new Error("assignment.errors.nameAlreadyExists");
                }
                // Create assignment
                const data = yield assignment_1.default.create(body);
                if (body.lesson) {
                    yield lesson_1.default.updateOne({ _id: body.lesson }, { $push: { assignments: data._id } });
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("assignment.errors.failed_to_create_assignment");
            }
        });
    }
    // Update assignment by ID
    updateById(assignmentId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            try {
                if (!assignmentId) {
                    throw new Error("assignment.errors.assignment_id_required");
                }
                const existingAssignment = yield assignment_1.default.findById(assignmentId).exec();
                if (!existingAssignment) {
                    throw new Error("exam.errors.exam_not_found");
                }
                // If the exam's lesson changes, update the lesson's assignments field
                if (((_a = existingAssignment.lesson) === null || _a === void 0 ? void 0 : _a.toString()) !== ((_b = body.lesson) === null || _b === void 0 ? void 0 : _b.toString())) {
                    // Remove the exam from the old lesson's assignments array
                    if (existingAssignment.lesson) {
                        yield lesson_1.default.updateOne({ _id: existingAssignment.lesson }, { $pull: { assignments: assignmentId } });
                    }
                    // Add the exam to the new lesson's assignments array
                    if (body.lesson) {
                        yield lesson_1.default.updateOne({ _id: body.lesson }, { $push: { assignments: assignmentId } });
                    }
                }
                const updatedAssignment = yield assignment_1.default.findByIdAndUpdate(assignmentId, { $set: body }, { new: true }).exec();
                if (!updatedAssignment) {
                    throw new Error("assignment.errors.assignment_not_found");
                }
                return updatedAssignment;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("assignment.errors.failed_to_update_assignment");
            }
        });
    }
    // Delete assignment by ID
    deleteById(assignmentId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!assignmentId) {
                    throw new Error("assignment.errors.assignment_id_required");
                }
                const deletedAssignment = yield assignment_1.default.findByIdAndDelete(assignmentId).exec();
                if (!deletedAssignment) {
                    throw new Error("assignment.errors.assignment_not_found");
                }
                if (deletedAssignment.lesson) {
                    yield lesson_1.default.updateOne({ _id: deletedAssignment.lesson }, { $pull: { exams: assignmentId } });
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("assignment.errors.failed_to_delete_assignment");
            }
        });
    }
}
exports.default = new AssignmentsService();
