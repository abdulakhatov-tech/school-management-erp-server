"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const assignments_1 = require("../../../controllers/assignments");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all assignments
router.get("/", verifyToken_1.verifyToken, assignments_1.getAllAssignments);
// GET: get assignment by id
router.get("/:assignmentId", verifyToken_1.verifyToken, assignments_1.getAssignmentById);
// POST: create a new assignment
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), assignments_1.createAssignment);
// PUT: update an existing assignment by id
router.put("/:assignmentId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), assignments_1.updateAssignmentById);
// DELETE: delete an existing assignment by id
router.delete("/:assignmentId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), assignments_1.deleteAssignmentById);
exports.default = router;
