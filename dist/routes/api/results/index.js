"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const results_1 = require("../../../controllers/results");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const router = (0, express_1.Router)();
// GET: get all Results
router.get("/", verifyToken_1.verifyToken, results_1.getAllResults);
// GET: get Result by id
router.get("/:resultId", verifyToken_1.verifyToken, results_1.getResultById);
// POST: create new Result
router.post("/create", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), results_1.createResult);
// PUT: update Result by id
router.put("/:resultId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), results_1.updateResultById);
// DELETE: delete Result by id
router.delete("/:resultId", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin", "teacher"), results_1.deleteResultById);
exports.default = router;
