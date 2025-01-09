import { Router } from "express";

import {
  authRoutes,
  adminsRoutes,
  uploadRoutes,
  classesRoutes,
  teachersRoutes,
  analyticsRoutes,
} from "./api";

const router = Router();

router.use("/auth", authRoutes);
router.use("/upload", uploadRoutes);
router.use("/classes", classesRoutes);
router.use("/analytics", analyticsRoutes);

// Users
router.use("/admins", adminsRoutes);
router.use("/teachers", teachersRoutes);

export default router;
