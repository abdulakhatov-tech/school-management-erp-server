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
exports.deleteAnnouncementById = exports.updateAnnouncementById = exports.createAnnouncement = exports.getAnnouncementById = exports.getAllAnnouncements = void 0;
const announcements_1 = __importDefault(require("../../services/announcements"));
const announcement_1 = require("../../validations/announcement");
const getAllAnnouncements = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield announcements_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllAnnouncements = getAllAnnouncements;
const getAnnouncementById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { announcementId } = req.params;
        const data = yield announcements_1.default.getById(announcementId);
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
exports.getAnnouncementById = getAnnouncementById;
const createAnnouncement = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, announcement_1.validateAnnouncementBody)(req.body);
        const data = yield announcements_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("announcement.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createAnnouncement = createAnnouncement;
const updateAnnouncementById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { announcementId } = req.params;
        const body = yield (0, announcement_1.validateAnnouncementBody)(req.body);
        const data = yield announcements_1.default.updateById(announcementId, body);
        res.status(200).json({
            success: true,
            message: req.t("announcement.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateAnnouncementById = updateAnnouncementById;
const deleteAnnouncementById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { announcementId } = req.params;
        yield announcements_1.default.deleteById(announcementId);
        res.status(200).json({
            success: true,
            message: req.t("announcement.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteAnnouncementById = deleteAnnouncementById;
