import { Router } from "express";
import { getAnalytics } from "../../../controllers/analytics";
import { verifyToken } from "../../../middlewares/verifyToken";
import { verifyRoles } from "../../../middlewares/verifyRole";

const router = Router();

router.get("/", verifyToken, verifyRoles("admin", "super-admin"), getAnalytics);

export default router;
