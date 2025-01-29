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
const lesson_1 = __importDefault(require("../../models/lesson"));
const user_1 = require("../../models/user");
const class_1 = __importDefault(require("../../models/class"));
const subject_1 = __importDefault(require("../../models/subject"));
class LessonsService {
    // Get all lessons with pagination, search, and status filtering
    getAll(_a) {
        return __awaiter(this, arguments, void 0, function* ({ page, limit, search, status, startDate, dueDate, class: ClassN, }) {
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
                if (ClassN && ClassN !== "all") {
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
                if (!page || !limit) {
                    // Fetch all lessons without pagination
                    const data = yield lesson_1.default.find(query)
                        .populate("teacher", "fullName")
                        .populate("class", "name")
                        .populate("subject", "name")
                        .exec();
                    return { data };
                }
                // Pagination logic
                const skip = (page - 1) * limit;
                const data = yield lesson_1.default.find(query)
                    .populate("teacher", "fullName")
                    .populate("class", "name")
                    .populate("subject", "name")
                    .skip(skip)
                    .limit(limit)
                    .exec();
                // Count the total number of items
                const total = yield lesson_1.default.countDocuments(query).exec();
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
                throw new Error("lesson.errors.failed_to_fetch_lessons");
            }
        });
    }
    // Get class Lessons
    getByClassId(classId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!classId) {
                    throw new Error("lesson.errors.class_id_required");
                }
                const data = yield lesson_1.default.find({ class: classId })
                    .populate("teacher", "fullName")
                    .populate("class", "name")
                    .populate("subject", "name")
                    .exec();
                if (!data) {
                    throw new Error("lesson.errors.lessons_not_found_for_class");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("lesson.errors.failed_to_fetch_lessons");
            }
        });
    }
    // Get teacher Lessons
    getByTeacherId(teacherId_1, _a) {
        return __awaiter(this, arguments, void 0, function* (teacherId, { date }) {
            try {
                if (!teacherId) {
                    throw new Error("lesson.errors.teacher_id_required");
                }
                const query = { teacher: teacherId };
                if (date) {
                    query.createdAt = {
                        $lte: new Date(date),
                    };
                }
                const data = yield lesson_1.default.find(query)
                    .populate("teacher", "fullName")
                    .populate("class", "name")
                    .populate("subject", "name")
                    .exec();
                if (!data) {
                    throw new Error("lesson.errors.lessons_not_found_for_teacher");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("lesson.errors.failed_to_fetch_lessons");
            }
        });
    }
    // Get lesson by ID
    getById(lessonId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!lessonId) {
                    throw new Error("lesson.errors.lesson_id_required");
                }
                const data = yield lesson_1.default.findById(lessonId)
                    .populate("teacher", "fullName")
                    .populate("class", "name")
                    .populate("subject", "name")
                    .exec();
                if (!data) {
                    throw new Error("lesson.errors.lesson_not_found");
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("lesson.errors.failed_to_fetch_lesson");
            }
        });
    }
    // Create a new lesson
    create(body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Check if name already exists
                const existingLesson = yield lesson_1.default.findOne({
                    name: body.name,
                });
                if (existingLesson) {
                    throw new Error("lesson.errors.nameAlreadyExists");
                }
                // Create lesson
                const data = yield lesson_1.default.create(body);
                if (body.class) {
                    yield class_1.default.findByIdAndUpdate(body.class, { $push: { lessons: data._id } }, { new: true }).exec();
                }
                if (body.teacher) {
                    yield user_1.TeacherModel.findByIdAndUpdate(body.teacher, { $push: { lessons: data._id } }, { new: true }).exec();
                }
                if (body.subject) {
                    // Add the lesson to the subject's lessons field
                    yield subject_1.default.findByIdAndUpdate(body.subject, // The subject ID passed in the body
                    { $push: { lessons: data._id } }, // Push the new lesson ID to the lessons array
                    { new: true }).exec();
                }
                return data;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("lesson.errors.failed_to_create_lesson");
            }
        });
    }
    // Update lesson by ID
    updateById(lessonId, body) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!lessonId) {
                    throw new Error("lesson.errors.lesson_id_required");
                }
                // Find the existing lesson
                const existingLesson = yield lesson_1.default.findById(lessonId).exec();
                if (!existingLesson) {
                    throw new Error("lesson.errors.lesson_not_found");
                }
                if (body.subject && body.subject !== String(existingLesson.subject)) {
                    // Remove the lesson from the previous subject
                    if (existingLesson.subject) {
                        yield subject_1.default.findByIdAndUpdate(existingLesson.subject, { $pull: { lessons: lessonId } }, { new: true }).exec();
                    }
                    // Add the lesson to the new subject
                    yield subject_1.default.findByIdAndUpdate(body.subject, // The new subject ID
                    { $push: { lessons: lessonId } }, // Add the lesson ID to the new subject
                    { new: true }).exec();
                }
                if (body.class && body.class !== String(existingLesson.class)) {
                    // Remove the lesson from the previous class
                    if (existingLesson.class) {
                        yield class_1.default.findByIdAndUpdate(existingLesson.class, { $pull: { lessons: lessonId } }, { new: true }).exec();
                    }
                    // Add the lesson to the new class
                    yield class_1.default.findByIdAndUpdate(body.class, { $push: { lessons: lessonId } }, { new: true }).exec();
                }
                // Update the teacher's lessons if the teacher has changed
                if (body.teacher && body.teacher !== String(existingLesson.teacher)) {
                    // Remove the lesson from the previous teacher
                    if (existingLesson.teacher) {
                        yield user_1.TeacherModel.findByIdAndUpdate(existingLesson.teacher, { $pull: { lessons: lessonId } }, { new: true }).exec();
                    }
                    // Add the lesson to the new teacher
                    yield user_1.TeacherModel.findByIdAndUpdate(body.teacher, { $push: { lessons: lessonId } }, { new: true }).exec();
                }
                const updatedLesson = yield lesson_1.default.findByIdAndUpdate(lessonId, { $set: body }, { new: true }).exec();
                if (!updatedLesson) {
                    throw new Error("lesson.errors.lesson_not_found");
                }
                return updatedLesson;
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("lesson.errors.failed_to_update_lesson");
            }
        });
    }
    // Delete lesson by ID
    deleteById(lessonId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!lessonId) {
                    throw new Error("lesson.errors.lesson_id_required");
                }
                // Find the lesson
                const lesson = yield lesson_1.default.findById(lessonId).exec();
                if (!lesson) {
                    throw new Error("lesson.errors.lesson_not_found");
                }
                if (lesson.subject) {
                    yield subject_1.default.findByIdAndUpdate(lesson.subject, // The subject ID
                    { $pull: { lessons: lessonId } }, // Remove the lesson ID from the subject's lessons array
                    { new: true }).exec();
                }
                if (lesson.class) {
                    yield class_1.default.findByIdAndUpdate(lesson.class, { $pull: { lessons: lessonId } }, { new: true }).exec();
                }
                // Remove the lesson from the teacher's lessons array
                if (lesson.teacher) {
                    yield user_1.TeacherModel.findByIdAndUpdate(lesson.teacher, { $pull: { lessons: lessonId } }, { new: true }).exec();
                }
                // Delete the lesson
                yield lesson_1.default.findByIdAndDelete(lessonId).exec();
            }
            catch (error) {
                throw error instanceof Error
                    ? error
                    : new Error("lesson.errors.failed_to_delete_lesson");
            }
        });
    }
}
exports.default = new LessonsService();
