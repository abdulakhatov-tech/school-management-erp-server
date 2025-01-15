import { Router } from "express";

import {
  createLesson,
  getAllLessons,
  getLessonById,
  updateLessonById,
  deleteLessonById,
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

export default router;
