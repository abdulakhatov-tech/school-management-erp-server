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
exports.deleteAttendanceById = exports.updateAttendanceById = exports.createAttendance = exports.getAttendanceById = exports.getAllAttendances = void 0;
const attendances_1 = __importDefault(require("../../services/attendances"));
const attendance_1 = require("../../validations/attendance");
const getAllAttendances = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield attendances_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllAttendances = getAllAttendances;
const getAttendanceById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { attendanceId } = req.params;
        const data = yield attendances_1.default.getById(attendanceId);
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
exports.getAttendanceById = getAttendanceById;
const createAttendance = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, attendance_1.validateAttendanceBody)(req.body);
        const data = yield attendances_1.default.createMany(body);
        res.status(200).json({
            success: true,
            message: req.t("attendance.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createAttendance = createAttendance;
const updateAttendanceById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () { });
exports.updateAttendanceById = updateAttendanceById;
const deleteAttendanceById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () { });
exports.deleteAttendanceById = deleteAttendanceById;
