import { Router } from "express";

import {
  createEvent,
  getEventById,
  getAllEvents,
  updateEventById,
  deleteEventById,
} from "../../../controllers/events";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

// GET: get all events
router.get("/", verifyToken, getAllEvents);

// GET: get event by id
router.get("/:eventId", verifyToken, getEventById);

// POST: create new event
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  createEvent
);

// PUT: update event by id
router.put(
  "/:eventId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  updateEventById
);

// DELETE: delete event by id
router.delete(
  "/:eventId",
  verifyToken,
  verifyRoles("admin", "super-admin", "teacher"),
  deleteEventById
);

export default router;
