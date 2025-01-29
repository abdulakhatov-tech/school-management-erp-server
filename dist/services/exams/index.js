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
const exam_1 = __importDefault(require("../../models/exam"));
const lesson_1 = __importDefault(require("../../models/lesson"));
class ExamsService {
    // Get all exams with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, lesson, }) {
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
                if (!page || !limit) {
                    // Fetch all exams without pagination
                    const data = yield exam_1.default.find(query)
                        .populate("lesson", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield exam_1.default.find(query)
                    .populate("lesson", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield exam_1.default.countDocuments(query).exec();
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
                throw new Error("exam.errors.failed_to_fetch_exams");
            }
        });
    }
    // Get exam by ID
    getById(examId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!examId) {
                    throw new Error("exam.errors.exam_id_required");
                }
                const data = yield exam_1.default.findById(examId)
                    .populate("lesson", "name")
                    .exec();
                if (!data) {
                    throw new Error("exam.errors.exam_not_found");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("exam.errors.failed_to_fetch_exam");
            }
        });
    }
    // Create a new exam
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if name already exists
                const existingExam = yield exam_1.default.findOne({
                    name: body.name,
                });
                if (existingExam) {
                    throw new Error("exam.errors.nameAlreadyExists");
                }
                // Create exam
                const data = yield exam_1.default.create(body);
                if (body.lesson) {
                    yield lesson_1.default.updateOne({ _id: body.lesson }, { $push: { exams: data._id } });
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("exam.errors.failed_to_create_exam");
            }
        });
    }
    // Update exam by ID
    updateById(examId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            try {
                if (!examId) {
                    throw new Error("exam.errors.exam_id_required");
                }
                const existingExam = yield exam_1.default.findById(examId).exec();
                if (!existingExam) {
                    throw new Error("exam.errors.exam_not_found");
                }
                // If the exam's lesson changes, update the lesson's exams field
                if (((_a = existingExam.lesson) === null || _a === void 0 ? void 0 : _a.toString()) !== ((_b = body.lesson) === null || _b === void 0 ? void 0 : _b.toString())) {
                    // Remove the exam from the old lesson's exams array
                    if (existingExam.lesson) {
                        yield lesson_1.default.updateOne({ _id: existingExam.lesson }, { $pull: { exams: examId } });
                    }
                    // Add the exam to the new lesson's exams array
                    if (body.lesson) {
                        yield lesson_1.default.updateOne({ _id: body.lesson }, { $push: { exams: examId } });
                    }
                }
                const updatedExam = yield exam_1.default.findByIdAndUpdate(examId, { $set: body }, { new: true }).exec();
                if (!updatedExam) {
                    throw new Error("exam.errors.exam_not_found");
                }
                return updatedExam;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("exam.errors.failed_to_update_exam");
            }
        });
    }
    // Delete exam by ID
    deleteById(examId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!examId) {
                    throw new Error("exam.errors.exam_id_required");
                }
                const deletedExam = yield exam_1.default.findByIdAndDelete(examId).exec();
                if (!deletedExam) {
                    throw new Error("exam.errors.exam_not_found");
                }
                if (deletedExam.lesson) {
                    yield lesson_1.default.updateOne({ _id: deletedExam.lesson }, { $pull: { exams: examId } });
                }
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("exam.errors.failed_to_delete_exam");
            }
        });
    }
}
exports.default = new ExamsService();
