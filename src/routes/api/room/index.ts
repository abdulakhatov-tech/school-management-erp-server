import { Router } from "express";
import {
  createRoom,
  deleteRoom,
  getAllRooms,
  getRoomById,
  updateRoomById,
} from "../../../controllers/room";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

// GET: get all rooms
router.get("/", verifyToken, getAllRooms);

// GET: get a room by id
router.get("/:roomId", verifyToken, getRoomById);

// POST: create a new room
router.post(
  "/create",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  createRoom
);

// PUT: update a room
router.put(
  "/:roomId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  updateRoomById
);

// DELETE: delete a room
router.delete(
  "/:roomId",
  verifyToken,
  verifyRoles("admin", "super-admin"),
  deleteRoom
);

export default router;
