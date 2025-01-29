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
exports.deleteTeacherById = exports.updateTeacherById = exports.createTeacher = exports.getTeacherById = exports.getAllTeachers = void 0;
const teachers_1 = __importDefault(require("../../../services/users/teachers"));
const users_1 = require("../../../validations/users");
const getAllTeachers = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield teachers_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllTeachers = getAllTeachers;
const getTeacherById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { teacherId } = req.params;
        const data = yield teachers_1.default.getById(teacherId);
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
exports.getTeacherById = getTeacherById;
const createTeacher = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, users_1.validateCreateTeacher)(req.body);
        const data = yield teachers_1.default.create(body);
        res.status(201).json({
            success: true,
            message: req.t("teacher.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createTeacher = createTeacher;
const updateTeacherById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { teacherId } = req.params;
        const body = yield (0, users_1.validateCreateTeacher)(req.body);
        const data = yield teachers_1.default.updateById(teacherId, body);
        res.status(200).json({
            success: true,
            message: req.t("teacher.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateTeacherById = updateTeacherById;
const deleteTeacherById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { teacherId } = req.params;
        yield teachers_1.default.deleteById(teacherId);
        res.status(200).json({
            success: true,
            message: req.t("teacher.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteTeacherById = deleteTeacherById;
