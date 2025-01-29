"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const subjects_1 = require("../../../controllers/subjects");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const router = (0, express_1.Router)();
// GET: get all lessons
router.get("/", verifyToken_1.verifyToken, subjects_1.getAllSubjects);
// GET: get subject by id
router.get("/:subjectId", verifyToken_1.verifyToken, subjects_1.getSubjectById);
// POST: create a new subject
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), subjects_1.createSubject);
// PUT: update an existing subject by id
router.put("/:subjectId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), subjects_1.updateSubjectById);
// DELETE: delete a subject by id
router.delete("/:subjectId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), subjects_1.deleteSubjectById);
exports.default = router;
