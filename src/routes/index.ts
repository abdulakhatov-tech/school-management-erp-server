import { Router } from "express";

import { analyticsRoutes, authRoutes } from "./api";

const router = Router();

router.use("/auth", authRoutes);
router.use("/analytics", analyticsRoutes);

export default router;
