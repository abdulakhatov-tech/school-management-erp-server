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
exports.deleteClassById = exports.updateClassById = exports.createClass = exports.getClassById = exports.getAllClasses = void 0;
const classes_1 = __importDefault(require("../../services/classes"));
const class_1 = require("../../validations/class");
const getAllClasses = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield classes_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllClasses = getAllClasses;
const getClassById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { classId } = req.params;
        const data = yield classes_1.default.getById(classId);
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
exports.getClassById = getClassById;
const createClass = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, class_1.validateClassBody)(req.body);
        const data = yield classes_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("class.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createClass = createClass;
const updateClassById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { classId } = req.params;
        const body = yield (0, class_1.validateClassBody)(req.body);
        const data = yield classes_1.default.updateById(classId, body);
        res.status(200).json({
            success: true,
            message: req.t("class.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateClassById = updateClassById;
const deleteClassById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { classId } = req.params;
        yield classes_1.default.deleteById(classId);
        res.status(200).json({
            success: true,
            message: req.t("class.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteClassById = deleteClassById;
