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
const result_1 = __importDefault(require("../../models/result"));
const user_1 = require("../../models/user");
const assignment_1 = __importDefault(require("../../models/assignment"));
const exam_1 = __importDefault(require("../../models/exam"));
class ResultsService {
    // Get all results with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, class: classId, startDate, dueDate, type, }) {
            try {
                // Build the query object
                const query = {};
                // Add search criteria if provided
                if (search) {
                    query.$or = [
                        { "exam.name": { $regex: search, $options: "i" } },
                        { "assignment.name": { $regex: search, $options: "i" } },
                    ];
                }
                // Add class filter if provided
                if (classId && classId !== "all") {
                    query.class = classId;
                }
                // Add type filter if provided
                if (type && type !== "all") {
                    if (type === "exam") {
                        query.exam = { $ne: null }; // Filter for results with exam not null
                    }
                    else if (type === "assignment") {
                        query.assignment = { $ne: null }; // Filter for results with assignment not null
                    }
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
                    // Fetch all results without pagination
                    const data = yield result_1.default.find(query)
                        .populate("student", "fullName")
                        .populate("exam", "name")
                        .populate("assignment", "name")
                        .populate("class", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield result_1.default.find(query)
                    .populate("student", "fullName")
                    .populate("exam", "name")
                    .populate("assignment", "name")
                    .populate("class", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield result_1.default.countDocuments(query).exec();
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
                throw new Error("result.errors.failed_to_fetch_results");
            }
        });
    }
    // Get result by ID
    getById(resultId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!resultId) {
                    throw new Error("result.errors.result_id_required");
                }
                const data = yield result_1.default.findById(resultId)
                    .populate("student", "fullName")
                    .populate("exam", "name")
                    .populate("assignment", "name")
                    .populate("class", "name")
                    .exec();
                if (!data) {
                    throw new Error("result.errors.result_not_found");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("result.errors.failed_to_fetch_result");
            }
        });
    }
    // Create a new result
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Create result
                const data = yield result_1.default.create(body);
                if (body.assignment) {
                    yield assignment_1.default.updateOne({ _id: body.assignment }, { $push: { results: data._id } });
                }
                if (body.exam) {
                    yield exam_1.default.updateOne({ _id: body.exam }, { $push: { results: data._id } });
                }
                if (body.student) {
                    yield user_1.StudentModel.updateOne({ _id: body.student }, { $push: { results: data._id } });
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("result.errors.failed_to_create_result");
            }
        });
    }
    // Update result by ID
    updateById(resultId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            try {
                if (!resultId) {
                    throw new Error("result.errors.result_id_required");
                }
                // Find the existing result
                const existingResult = yield result_1.default.findById(resultId).exec();
                if (!existingResult) {
                    throw new Error("result.errors.result_not_found");
                }
                if (((_a = existingResult.exam) === null || _a === void 0 ? void 0 : _a.toString()) !== ((_b = body.exam) === null || _b === void 0 ? void 0 : _b.toString())) {
                    // Remove result from the old exam's results array
                    if (existingResult.exam) {
                        yield exam_1.default.updateOne({ _id: existingResult.exam }, { $pull: { results: resultId } });
                    }
                    // Add result to the new exam's results array
                    if (body.exam) {
                        yield exam_1.default.updateOne({ _id: body.exam }, { $push: { results: resultId } });
                    }
                }
                if (((_c = existingResult.assignment) === null || _c === void 0 ? void 0 : _c.toString()) !== ((_d = body.assignment) === null || _d === void 0 ? void 0 : _d.toString())) {
                    // Remove result from the old assignment's results array
                    if (existingResult.assignment) {
                        yield assignment_1.default.updateOne({ _id: existingResult.assignment }, { $pull: { results: resultId } });
                    }
                    // Add result to the new assignment's results array
                    if (body.assignment) {
                        yield assignment_1.default.updateOne({ _id: body.assignment }, { $push: { results: resultId } });
                    }
                }
                if (existingResult.student.toString() !== body.student.toString()) {
                    // Remove result from the old student's results array
                    yield user_1.StudentModel.updateOne({ _id: existingResult.student }, { $pull: { results: resultId } });
                    // Add result to the new student's results array
                    yield user_1.StudentModel.updateOne({ _id: body.student }, { $push: { results: resultId } });
                }
                const updatedResult = yield result_1.default.findByIdAndUpdate(resultId, { $set: body }, { new: true }).exec();
                if (!updatedResult) {
                    throw new Error("result.errors.result_not_found");
                }
                return updatedResult;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("result.errors.failed_to_update_result");
            }
        });
    }
    // Delete result by ID
    deleteById(resultId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!resultId) {
                    throw new Error("result.errors.result_id_required");
                }
                const deletedResult = yield result_1.default.findByIdAndDelete(resultId).exec();
                if (!deletedResult) {
                    throw new Error("result.errors.result_not_found");
                }
                if (deletedResult.exam) {
                    yield exam_1.default.updateOne({ _id: deletedResult.exam }, { $pull: { results: resultId } });
                }
                if (deletedResult.assignment) {
                    yield assignment_1.default.updateOne({ _id: deletedResult.assignment }, { $pull: { results: resultId } });
                }
                if (deletedResult.student) {
                    yield user_1.StudentModel.updateOne({ _id: deletedResult.student }, { $pull: { results: resultId } });
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("result.errors.failed_to_delete_result");
            }
        });
    }
}
exports.default = new ResultsService();
