import { Router } from "express";

import {
  createAttendance,
  getAttendanceById,
  getAllAttendances,
  updateAttendanceById,
  deleteAttendanceById,
} from "../../../controllers/attendances";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

// GET: get all attendances
router.get("/", verifyToken, getAllAttendances);

// GET: get attendance by id
router.get("/:attendanceId", verifyToken, getAttendanceById);

// POST: create new attendance
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createAttendance
);

// PUT: update attendance by id
router.put(
  "/:attendanceId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateAttendanceById
);

// DELETE: delete attendance by id
router.delete(
  "/:attendanceId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteAttendanceById
);

export default router;
