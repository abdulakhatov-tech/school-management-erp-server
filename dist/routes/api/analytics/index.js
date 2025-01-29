"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_1 = require("../../../controllers/analytics");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const verifyRole_1 = require("../../../middlewares/verifyRole");
const router = (0, express_1.Router)();
router.get("/", verifyToken_1.verifyToken, (0, verifyRole_1.verifyRoles)("admin", "super-admin"), analytics_1.getAnalytics);
exports.default = router;
