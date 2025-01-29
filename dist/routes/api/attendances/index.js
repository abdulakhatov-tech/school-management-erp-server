"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const attendances_1 = require("../../../controllers/attendances");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all attendances
router.get("/", verifyToken_1.verifyToken, attendances_1.getAllAttendances);
// GET: get attendance by id
router.get("/:attendanceId", verifyToken_1.verifyToken, attendances_1.getAttendanceById);
// POST: create new attendance
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), attendances_1.createAttendance);
// PUT: update attendance by id
router.put("/:attendanceId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), attendances_1.updateAttendanceById);
// DELETE: delete attendance by id
router.delete("/:attendanceId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), attendances_1.deleteAttendanceById);
exports.default = router;
