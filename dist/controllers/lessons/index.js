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
exports.deleteLessonById = exports.updateLessonById = exports.createLesson = exports.getLessonById = exports.getTeacherLessons = exports.getClassLessons = exports.getAllLessons = void 0;
const lessons_1 = __importDefault(require("../../services/lessons"));
const lesson_1 = require("../../validations/lesson");
const getAllLessons = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield lessons_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllLessons = getAllLessons;
const getClassLessons = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { classId } = req.params;
        const data = yield lessons_1.default.getByClassId(classId);
        res.status(200).json({
            success: true,
            message: "ok",
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getClassLessons = getClassLessons;
const getTeacherLessons = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const query = req.query;
        const { teacherId } = req.params;
        const data = yield lessons_1.default.getByTeacherId(teacherId, query);
        res.status(200).json({
            success: true,
            message: "ok",
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getTeacherLessons = getTeacherLessons;
const getLessonById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { lessonId } = req.params;
        const data = yield lessons_1.default.getById(lessonId);
        res.status(200).json({
            success: true,
            message: "ok",
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getLessonById = getLessonById;
const createLesson = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, lesson_1.validateLessonBody)(req.body);
        const data = yield lessons_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("lesson.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createLesson = createLesson;
const updateLessonById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { lessonId } = req.params;
        const body = yield (0, lesson_1.validateLessonBody)(req.body);
        const data = yield lessons_1.default.updateById(lessonId, body);
        res.status(200).json({
            success: true,
            message: req.t("lesson.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateLessonById = updateLessonById;
const deleteLessonById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { lessonId } = req.params;
        yield lessons_1.default.deleteById(lessonId);
        res.status(200).json({
            success: true,
            message: req.t("lesson.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteLessonById = deleteLessonById;
