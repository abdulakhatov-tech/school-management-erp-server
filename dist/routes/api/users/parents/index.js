"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const parents_1 = require("../../../../controllers/users/parents");
const verifyRole_1 = require("../../../../middlewares/verifyRole");
const verifyToken_1 = require("../../../../middlewares/verifyToken");
const router = (0, express_1.Router)();
// GET: get all parents
router.get("/", verifyToken_1.verifyToken, parents_1.getAllParents);
// GET: get parent by id
router.get("/:parentId", verifyToken_1.verifyToken, parents_1.getParentById);
// POST: create a new parent
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin", "admin"), parents_1.createParent);
// PUT: update parent by id
router.put("/:parentId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "parent"), parents_1.updateParentById);
// DELETE: delete parent by id
router.delete("/:parentId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin", "admin"), parents_1.deleteParentById);
exports.default = router;
