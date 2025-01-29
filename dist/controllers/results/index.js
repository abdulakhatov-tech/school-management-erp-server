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
exports.deleteResultById = exports.updateResultById = exports.createResult = exports.getResultById = exports.getAllResults = void 0;
const results_1 = __importDefault(require("../../services/results"));
const result_1 = require("../../validations/result");
const getAllResults = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield results_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllResults = getAllResults;
const getResultById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { resultId } = req.params;
        const data = yield results_1.default.getById(resultId);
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
exports.getResultById = getResultById;
const createResult = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, result_1.validateResultBody)(req.body);
        const data = yield results_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("result.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createResult = createResult;
const updateResultById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { resultId } = req.params;
        const body = yield (0, result_1.validateResultBody)(req.body);
        const data = yield results_1.default.updateById(resultId, body);
        res.status(200).json({
            success: true,
            message: req.t("result.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateResultById = updateResultById;
const deleteResultById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { resultId } = req.params;
        yield results_1.default.deleteById(resultId);
        res.status(200).json({
            success: true,
            message: req.t("result.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteResultById = deleteResultById;
