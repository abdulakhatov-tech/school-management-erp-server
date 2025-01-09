import { Router } from "express";

import { getAllClasses } from "../../../controllers/classes";
import { verifyToken } from "../../../middlewares/verifyToken";

const router = Router();

// GET: get all classes
router.get("/", verifyToken, getAllClasses);

export default router;
