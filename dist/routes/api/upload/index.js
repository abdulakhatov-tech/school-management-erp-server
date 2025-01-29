"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const storage_1 = require("../../../config/storage");
const verifyToken_1 = require("../../../middlewares/verifyToken");
const upload_1 = require("../../../controllers/upload");
const router = (0, express_1.Router)();
// POST: upload an image
router.post("/image", verifyToken_1.verifyToken, storage_1.upload.single("image"), upload_1.uploadImage);
// POST: upload multiple images
router.post("/images", verifyToken_1.verifyToken, storage_1.upload.array("images", 4), upload_1.uploadMultipleImages);
exports.default = router;
