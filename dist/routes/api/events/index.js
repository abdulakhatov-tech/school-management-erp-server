"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_1 = require("../../../controllers/events");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all events
router.get("/", verifyToken_1.verifyToken, events_1.getAllEvents);
// GET: get event by id
router.get("/:eventId", verifyToken_1.verifyToken, events_1.getEventById);
// POST: create new event
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), events_1.createEvent);
// PUT: update event by id
router.put("/:eventId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), events_1.updateEventById);
// DELETE: delete event by id
router.delete("/:eventId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), events_1.deleteEventById);
exports.default = router;
