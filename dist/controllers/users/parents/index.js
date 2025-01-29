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
exports.deleteParentById = exports.updateParentById = exports.createParent = exports.getParentById = exports.getAllParents = void 0;
const parents_1 = __importDefault(require("../../../services/users/parents"));
const users_1 = require("../../../validations/users");
const getAllParents = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield parents_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllParents = getAllParents;
const getParentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { parentId } = req.params;
        const data = yield parents_1.default.getById(parentId);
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
exports.getParentById = getParentById;
const createParent = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, users_1.validateCreateParent)(req.body);
        const data = yield parents_1.default.create(body);
        res.status(201).json({
            success: true,
            message: req.t("parent.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createParent = createParent;
const updateParentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { parentId } = req.params;
        const body = yield (0, users_1.validateCreateParent)(req.body);
        const data = yield parents_1.default.updateById(parentId, body);
        res.status(200).json({
            success: true,
            message: req.t("parent.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateParentById = updateParentById;
const deleteParentById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { parentId } = req.params;
        yield parents_1.default.deleteById(parentId);
        res.status(200).json({
            success: true,
            message: req.t("parent.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteParentById = deleteParentById;
