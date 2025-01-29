"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const announcements_1 = require("../../../controllers/announcements");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all announcements
router.get("/", verifyToken_1.verifyToken, announcements_1.getAllAnnouncements);
// GET: get announcement by id
router.get("/:announcementId", verifyToken_1.verifyToken, announcements_1.getAnnouncementById);
// POST: create new announcement
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), announcements_1.createAnnouncement);
// PUT: update announcement by id
router.put("/:announcementId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), announcements_1.updateAnnouncementById);
// DELETE: delete announcement by id
router.delete("/:announcementId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), announcements_1.deleteAnnouncementById);
exports.default = router;
