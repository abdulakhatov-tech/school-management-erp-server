import { Router } from "express";

import { upload } from "../../../config/storage";
import { verifyToken } from "../../../middlewares/verifyToken";
import { uploadImage, uploadMultipleImages } from "../../../controllers/upload";

const router = Router();

// POST: upload an image
router.post(
  "/image",
  verifyToken as any,
  upload.single("image"),
  uploadImage as any
);

// POST: upload multiple images
router.post(
  "/images",
  verifyToken as any,
  upload.array("images", 4),
  uploadMultipleImages as any
);

export default router;
