"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const exams_1 = require("../../../controllers/exams");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const router = (0, express_1.Router)();
// GET: get all exams
router.get("/", verifyToken_1.verifyToken, exams_1.getAllExams);
// GET: get exam by id
router.get("/:examId", verifyToken_1.verifyToken, exams_1.getExamById);
// POST: create a new exam
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), exams_1.createExam);
// PUT: update an existing exam by id
router.put("/:examId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), exams_1.updateExamById);
// DELETE: delete an existing exam by id
router.delete("/:examId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), exams_1.deleteExamById);
exports.default = router;
