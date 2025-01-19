import { Router } from "express";

import {
  createResult,
  getAllResults,
  getResultById,
  updateResultById,
  deleteResultById,
} from "../../../controllers/results";

import { verifyRoles } from "../../../middlewares/verifyRole";
import { verifyToken } from "../../../middlewares/verifyToken";

const router = Router();

// GET: get all Results
router.get("/", verifyToken, getAllResults);

// GET: get Result by id
router.get("/:resultId", verifyToken, getResultById);

// POST: create new Result
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createResult
);

// PUT: update Result by id
router.put(
  "/:resultId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateResultById
);

// DELETE: delete Result by id
router.delete(
  "/:resultId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteResultById
);

export default router;
