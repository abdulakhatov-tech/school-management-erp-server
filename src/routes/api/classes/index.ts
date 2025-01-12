import { Router } from "express";

import {
  createClass,
  getClassById,
  getAllClasses,
  updateClassById,
  deleteClassById,
} from "../../../controllers/classes";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

// GET: get all classes
router.get("/", verifyToken, getAllClasses);

// GET: get class by id
router.get("/:classId", verifyToken, getClassById);

// POST: create class
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  createClass
);

// PUT: update class by id
router.put(
  "/:classId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  updateClassById
);

// DELETE: delete class by id
router.delete(
  "/:classId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  deleteClassById
);

export default router;
