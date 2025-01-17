import { Router } from "express";

import {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubjectById,
  deleteSubjectById,
} from "../../../controllers/subjects";
import { verifyRoles } from "../../../middlewares/verifyRole";
import { verifyToken } from "../../../middlewares/verifyToken";

const router = Router();

// GET: get all lessons
router.get("/", verifyToken, getAllSubjects);

// GET: get subject by id
router.get("/:subjectId", verifyToken, getSubjectById);

// POST: create a new subject
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  createSubject
);

// PUT: update an existing subject by id
router.put(
  "/:subjectId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  updateSubjectById
);

// DELETE: delete a subject by id
router.delete(
  "/:subjectId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  deleteSubjectById
);

export default router;
