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
exports.deleteAdminById = exports.updateAdminById = exports.createAdmin = exports.getAdminById = exports.getAllAdmins = void 0;
const admins_1 = __importDefault(require("../../../services/users/admins"));
const users_1 = require("../../../validations/users");
const getAllAdmins = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield admins_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllAdmins = getAllAdmins;
const getAdminById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { adminId } = req.params;
        const data = yield admins_1.default.getById(adminId);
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
exports.getAdminById = getAdminById;
const createAdmin = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, users_1.validateCreateAdmin)(req.body);
        const data = yield admins_1.default.create(body);
        res.status(201).json({
            success: true,
            message: req.t("admin.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createAdmin = createAdmin;
const updateAdminById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { adminId } = req.params;
        const body = yield (0, users_1.validateCreateAdmin)(req.body);
        const data = yield admins_1.default.updateById(adminId, body);
        res.status(200).json({
            success: true,
            message: req.t("admin.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateAdminById = updateAdminById;
const deleteAdminById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { adminId } = req.params;
        yield admins_1.default.deleteById(adminId);
        res.status(200).json({
            success: true,
            message: req.t("admin.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteAdminById = deleteAdminById;
