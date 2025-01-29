"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lessons_1 = require("../../../controllers/lessons");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const router = (0, express_1.Router)();
// GET: get all lessons
router.get("/", verifyToken_1.verifyToken, lessons_1.getAllLessons);
// GET: get lesson by id
router.get("/:lessonId", verifyToken_1.verifyToken, lessons_1.getLessonById);
// POST: create new lesson
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), lessons_1.createLesson);
// PUT: update lesson by id
router.put("/:lessonId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), lessons_1.updateLessonById);
// DELETE: delete lesson by id
router.delete("/:lessonId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), lessons_1.deleteLessonById);
// GET: get all lesson by class id
router.get("/class/:classId", verifyToken_1.verifyToken, lessons_1.getClassLessons);
// GET: get all lesson by teacher id
router.get("/teacher/:teacherId", verifyToken_1.verifyToken, lessons_1.getTeacherLessons);
exports.default = router;
