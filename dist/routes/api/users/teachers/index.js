"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const teachers_1 = require("../../../../controllers/users/teachers");
const verifyToken_1 = require("../../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all teachers
router.get("/", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher", "student", "parent"), teachers_1.getAllTeachers);
// GET: get teacher by id
router.get("/:teacherId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher", "student", "parent"), teachers_1.getTeacherById);
// POST: create teacher
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin", "admin"), teachers_1.createTeacher);
// PUT: update teacher by id
router.put("/:teacherId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), teachers_1.updateTeacherById);
// DELETE: delete teacher by id
router.delete("/:teacherId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin", "admin"), teachers_1.deleteTeacherById);
exports.default = router;
