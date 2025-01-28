import { Router } from "express";

import {
  createLesson,
  getAllLessons,
  getLessonById,
  updateLessonById,
  deleteLessonById,
  getClassLessons,
  getTeacherLessons
} from "../../../controllers/lessons";

import { verifyRoles } from "../../../middlewares/verifyRole";
import { verifyToken } from "../../../middlewares/verifyToken";

const router = Router();

// GET: get all lessons
router.get("/", verifyToken, getAllLessons);

// GET: get lesson by id
router.get("/:lessonId", verifyToken, getLessonById);

// POST: create new lesson
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createLesson
);

// PUT: update lesson by id
router.put(
  "/:lessonId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateLessonById
);

// DELETE: delete lesson by id
router.delete(
  "/:lessonId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteLessonById
);

// GET: get all lesson by class id
router.get("/class/:classId", verifyToken, getClassLessons);

// GET: get all lesson by teacher id
router.get("/teacher/:teacherId", verifyToken, getTeacherLessons);

export default router;
