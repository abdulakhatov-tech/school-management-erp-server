"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const students_1 = require("../../../../controllers/users/students");
const verifyToken_1 = require("../../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all students
router.get("/", verifyToken_1.verifyToken, students_1.getAllStudents);
// GET: get student by id
router.get("/:studentId", verifyToken_1.verifyToken, students_1.getStudentById);
// POST: create student
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin", "admin"), students_1.createStudent);
// PUT: update student by id
router.put("/:studentId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "student"), students_1.updateStudentById);
// DELETE: delete student by id
router.delete("/:studentId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin", "admin"), students_1.deleteStudentById);
exports.default = router;
