import { Router } from "express";

import { analyticsRoutes, authRoutes, adminsRoutes } from "./api";

const router = Router();

router.use("/auth", authRoutes);
router.use("/analytics", analyticsRoutes);

// Users
router.use("/admins", adminsRoutes);

export default router;
