"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admins_1 = require("../../../../controllers/users/admins");
const verifyToken_1 = require("../../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
// GET: get all admins
router.get("/", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), admins_1.getAllAdmins);
// GET: get admin by id
router.get("/:adminId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), admins_1.getAdminById);
// POST: create admin
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin"), admins_1.createAdmin);
// PUT: update admin by id
router.put("/:adminId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), admins_1.updateAdminById);
// DELETE: delete admin by id
router.delete("/:adminId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("super-admin"), admins_1.deleteAdminById);
exports.default = router;
