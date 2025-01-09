import { Router } from "express";

import {
    createTeacher,
    getTeacherById,
    getAllTeachers,
    deleteTeacherById,
    updateTeacherById,
  } from "../../../../controllers/users/teachers";
import { verifyToken } from "../../../../middlewares/verifyToken";
import { verifyRoles } from "../../../../middlewares/verifyRole";

const router = Router();

// GET: get all teachers
router.get(
  "/",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher", "student", "parent"),
  getAllTeachers
);

// GET: get teacher by id
router.get(
  "/:teacherId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher", "student", "parent"),
  getTeacherById
);

// POST: create teacher
router.post(
  "/create",
  verifyToken,
  verifyRoles("super-admin", "admin"),
  createTeacher
);

// PUT: update teacher by id
router.put(
  "/:teacherId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateTeacherById
);

// DELETE: delete teacher by id
router.delete(
  "/:teacherId",
  verifyToken,
  verifyRoles("super-admin", "admin"),
  deleteTeacherById
);

export default router;
