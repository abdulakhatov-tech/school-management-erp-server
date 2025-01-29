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
exports.deleteRoom = exports.updateRoomById = exports.createRoom = exports.getRoomById = exports.getAllRooms = void 0;
const room_1 = __importDefault(require("../../services/room"));
const room_2 = require("../../validations/room");
const getAllRooms = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield room_1.default.getAll(req.query);
        res.status(200).json(Object.assign({ success: true, message: "ok" }, data));
    }
    catch (error) {
        next(error);
    }
});
exports.getAllRooms = getAllRooms;
const getRoomById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { roomId } = req.params;
        const data = yield room_1.default.getById(roomId);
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
exports.getRoomById = getRoomById;
const createRoom = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = yield (0, room_2.validateRoomBody)(req.body);
        const data = yield room_1.default.create(body);
        res.status(200).json({
            success: true,
            message: req.t("room.success.created"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createRoom = createRoom;
const updateRoomById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { roomId } = req.params;
        const body = yield (0, room_2.validateRoomBody)(req.body);
        const data = yield room_1.default.updateById(roomId, body);
        res.status(200).json({
            success: true,
            message: req.t("rooom.success.updated"),
            data,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updateRoomById = updateRoomById;
const deleteRoom = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { roomId } = req.params;
        yield room_1.default.deleteById(roomId);
        res.status(200).json({
            success: true,
            message: req.t("room.success.deleted"),
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteRoom = deleteRoom;
