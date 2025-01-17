import { Router } from "express";

import {
  createExam,
  getExamById,
  getAllExams,
  updateExamById,
  deleteExamById,
} from "../../../controllers/exams";
import { verifyRoles } from "../../../middlewares/verifyRole";
import { verifyToken } from "../../../middlewares/verifyToken";

const router = Router();

// GET: get all exams
router.get("/", verifyToken, getAllExams);

// GET: get exam by id
router.get("/:examId", verifyToken, getExamById);

// POST: create a new exam
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createExam
);

// PUT: update an existing exam by id
router.put(
  "/:examId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateExamById
);

// DELETE: delete an existing exam by id
router.delete(
  "/:examId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteExamById
);

export default router;
