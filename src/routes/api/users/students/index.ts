import { Router } from "express";

import {
  createStudent,
  deleteStudentById,
  getAllStudents,
  getStudentById,
  updateStudentById,
} from "../../../../controllers/users/students";
import { verifyToken } from "../../../../middlewares/verifyToken";
import { verifyRoles } from "../../../../middlewares/verifyRole";

const router = Router();

// GET: get all students
router.get("/", verifyToken, getAllStudents);

// GET: get student by id
router.get("/:studentId", verifyToken, getStudentById);

// POST: create student
router.post(
  "/create",
  verifyToken,
  verifyRoles("super-admin", "admin"),
  createStudent
);

// PUT: update student by id
router.put(
  "/:studentId",
  verifyToken,
  verifyRoles("admin", "super-admin", "student"),
  updateStudentById
);

// DELETE: delete student by id
router.delete(
  "/:studentId",
  verifyToken,
  verifyRoles("super-admin", "admin"),
  deleteStudentById
);

export default router;
