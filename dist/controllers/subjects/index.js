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
exports.deleteSubjectById = exports.updateSubjectById = exports.createSubject = exports.getSubjectById = exports.getAllSubjects = void 0;
const subjects_1 = __importDefault(require("../../services/subjects"));
const subject_1 = require("../../validations/subject");
const getAllSubjects = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield subjects_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllSubjects = getAllSubjects;
const getSubjectById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { subjectId } = req.params;
        const data = yield subjects_1.default.getById(subjectId);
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
exports.getSubjectById = getSubjectById;
const createSubject = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, subject_1.validateSubjectBody)(req.body);
        const data = yield subjects_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("subject.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createSubject = createSubject;
const updateSubjectById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { subjectId } = req.params;
        const body = yield (0, subject_1.validateSubjectBody)(req.body);
        const data = yield subjects_1.default.updateById(subjectId, body);
        res.status(200).json({
            success: true,
            message: req.t("subject.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateSubjectById = updateSubjectById;
const deleteSubjectById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { subjectId } = req.params;
        yield subjects_1.default.deleteById(subjectId);
        res.status(200).json({
            success: true,
            message: req.t("subject.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteSubjectById = deleteSubjectById;
