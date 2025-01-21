import { Router } from "express";

import {
  createAnnouncement,
  getAnnouncementById,
  getAllAnnouncements,
  updateAnnouncementById,
  deleteAnnouncementById,
} from "../../../controllers/announcements";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

// GET: get all announcements
router.get("/", verifyToken, getAllAnnouncements);

// GET: get announcement by id
router.get("/:announcementId", verifyToken, getAnnouncementById);

// POST: create new announcement
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createAnnouncement
);

// PUT: update announcement by id
router.put(
  "/:announcementId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateAnnouncementById
);

// DELETE: delete announcement by id
router.delete(
  "/:announcementId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteAnnouncementById
);

export default router;
