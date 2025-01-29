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
exports.deleteStudentById = exports.updateStudentById = exports.createStudent = exports.getStudentById = exports.getAllStudents = void 0;
const students_1 = __importDefault(require("../../../services/users/students"));
const users_1 = require("../../../validations/users");
const getAllStudents = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield students_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllStudents = getAllStudents;
const getStudentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId } = req.params;
        const data = yield students_1.default.getById(studentId);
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
exports.getStudentById = getStudentById;
const createStudent = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, users_1.validateCreateStudent)(req.body);
        const data = yield students_1.default.create(body);
        res.status(201).json({
            success: true,
            message: req.t("student.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createStudent = createStudent;
const updateStudentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId } = req.params;
        const body = yield (0, users_1.validateCreateStudent)(req.body);
        const data = yield students_1.default.updateById(studentId, body);
        res.status(200).json({
            success: true,
            message: req.t("student.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateStudentById = updateStudentById;
const deleteStudentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { studentId } = req.params;
        yield students_1.default.deleteById(studentId);
        res.status(200).json({
            success: true,
            message: req.t("student.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteStudentById = deleteStudentById;
