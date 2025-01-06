import { Router } from "express";

import { analyticsRoutes, authRoutes, adminsRoutes, uploadRoutes } from "./api";

const router = Router();

router.use("/auth", authRoutes);
router.use("/upload", uploadRoutes);
router.use("/analytics", analyticsRoutes);

// Users
router.use("/admins", adminsRoutes);

export default router;
