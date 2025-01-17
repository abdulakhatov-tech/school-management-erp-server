import { Router } from "express";

import {
  createAssignment,
  getAssignmentById,
  getAllAssignments,
  updateAssignmentById,
  deleteAssignmentById,
} from "../../../controllers/assignments";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

// GET: get all assignments
router.get("/", verifyToken, getAllAssignments);

// GET: get assignment by id
router.get("/:assignmentId", verifyToken, getAssignmentById);

// POST: create a new assignment
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createAssignment
);

// PUT: update an existing assignment by id
router.put(
  "/:assignmentId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateAssignmentById
);

// DELETE: delete an existing assignment by id
router.delete(
  "/:assignmentId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteAssignmentById
);

export default router;
