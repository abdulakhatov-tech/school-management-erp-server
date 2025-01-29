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
exports.deleteAssignmentById = exports.updateAssignmentById = exports.createAssignment = exports.getAssignmentById = exports.getAllAssignments = void 0;
const assignments_1 = __importDefault(require("../../services/assignments"));
const assingment_1 = require("../../validations/assingment");
const getAllAssignments = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield assignments_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllAssignments = getAllAssignments;
const getAssignmentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { assignmentId } = req.params;
        const data = yield assignments_1.default.getById(assignmentId);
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
exports.getAssignmentById = getAssignmentById;
const createAssignment = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, assingment_1.validateAssignmentBody)(req.body);
        const data = yield assignments_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("assignment.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createAssignment = createAssignment;
const updateAssignmentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { assignmentId } = req.params;
        const body = yield (0, assingment_1.validateAssignmentBody)(req.body);
        const data = yield assignments_1.default.updateById(assignmentId, body);
        res.status(200).json({
            success: true,
            message: req.t("assignment.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateAssignmentById = updateAssignmentById;
const deleteAssignmentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { assignmentId } = req.params;
        yield assignments_1.default.deleteById(assignmentId);
        res.status(200).json({
            success: true,
            message: req.t("assignment.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteAssignmentById = deleteAssignmentById;
