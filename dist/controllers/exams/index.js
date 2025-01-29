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
exports.deleteExamById = exports.updateExamById = exports.createExam = exports.getExamById = exports.getAllExams = void 0;
const exams_1 = __importDefault(require("../../services/exams"));
const exam_1 = require("../../validations/exam");
const getAllExams = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield exams_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllExams = getAllExams;
const getExamById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { examId } = req.params;
        const data = yield exams_1.default.getById(examId);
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
exports.getExamById = getExamById;
const createExam = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, exam_1.validateExamBody)(req.body);
        const data = yield exams_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("exam.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createExam = createExam;
const updateExamById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { examId } = req.params;
        const body = yield (0, exam_1.validateExamBody)(req.body);
        const data = yield exams_1.default.updateById(examId, body);
        res.status(200).json({
            success: true,
            message: req.t("exam.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateExamById = updateExamById;
const deleteExamById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { examId } = req.params;
        yield exams_1.default.deleteById(examId);
        res.status(200).json({
            success: true,
            message: req.t("exam.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteExamById = deleteExamById;
