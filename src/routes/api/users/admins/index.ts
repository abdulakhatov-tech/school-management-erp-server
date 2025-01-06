import { Router } from "express";

import {
  createAdmin,
  getAdminById,
  getAllAdmins,
  deleteAdminById,
  updateAdminById,
} from "../../../../controllers/users/admins";
import { verifyToken } from "../../../../middlewares/verifyToken";
import { verifyRoles } from "../../../../middlewares/verifyRole";

const router = Router();

// GET: get all admins
router.get("/", verifyToken, verifyRoles("admin", "super-admin"), getAllAdmins);

// GET: get admin by id
router.get(
  "/:adminId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  getAdminById
);

// POST: create admin
router.post(
  "/create",
  verifyToken,
  verifyRoles("super-admin"),
  createAdmin
);

// PUT: update admin by id
router.put(
  "/:adminId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  updateAdminById
);

// DELETE: delete admin by id
router.delete(
  "/:adminId",
  verifyToken,
  verifyRoles("super-admin"),
  deleteAdminById
);

export default router;
