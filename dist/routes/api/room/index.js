"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const room_1 = require("../../../controllers/room");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all rooms
router.get("/", verifyToken_1.verifyToken, room_1.getAllRooms);
// GET: get a room by id
router.get("/:roomId", verifyToken_1.verifyToken, room_1.getRoomById);
// POST: create a new room
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), room_1.createRoom);
// PUT: update a room
router.put("/:roomId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), room_1.updateRoomById);
// DELETE: delete a room
router.delete("/:roomId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), room_1.deleteRoom);
exports.default = router;
