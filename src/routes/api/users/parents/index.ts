import { Router } from "express";

import {
  createParent,
  getAllParents,
  getParentById,
  updateParentById,
  deleteParentById,
} from "../../../../controllers/users/parents";
import { verifyRoles } from "../../../../middlewares/verifyRole";
import { verifyToken } from "../../../../middlewares/verifyToken";

const router = Router();

// GET: get all parents
router.get("/", verifyToken, getAllParents);

// GET: get parent by id
router.get("/:parentId", verifyToken, getParentById);

// POST: create a new parent
router.post(
  "/create",
  verifyToken,
  verifyRoles("super-admin", "admin"),
  createParent
);

// PUT: update parent by id
router.put(
  "/:parentId",
  verifyToken,
  verifyRoles("admin", "super-admin", "parent"),
  updateParentById
);

// DELETE: delete parent by id
router.delete(
  "/:parentId",
  verifyToken,
  verifyRoles("super-admin", "admin"),
  deleteParentById
);

export default router;
