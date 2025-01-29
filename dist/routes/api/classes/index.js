"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const classes_1 = require("../../../controllers/classes");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all classes
router.get("/", verifyToken_1.verifyToken, classes_1.getAllClasses);
// GET: get class by id
router.get("/:classId", verifyToken_1.verifyToken, classes_1.getClassById);
// POST: create class
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), classes_1.createClass);
// PUT: update class by id
router.put("/:classId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), classes_1.updateClassById);
// DELETE: delete class by id
router.delete("/:classId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), classes_1.deleteClassById);
exports.default = router;
