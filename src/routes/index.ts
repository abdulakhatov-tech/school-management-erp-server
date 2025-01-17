import { Router } from "express";

import {
  roomRoutes,
  authRoutes,
  adminsRoutes,
  uploadRoutes,
  classesRoutes,
  subjectRoutes,
  lessonsRoutes,
  parentsRoutes,
  teachersRoutes,
  studentsRoutes,
  analyticsRoutes,
  examsRoutes,
} from "./api";

const router = Router();

router.use("/auth", authRoutes);
router.use("/rooms", roomRoutes);
router.use("/exams", examsRoutes);
router.use("/upload", uploadRoutes);
router.use("/classes", classesRoutes);
router.use("/lessons", lessonsRoutes);
router.use("/subjects", subjectRoutes);
router.use("/analytics", analyticsRoutes);

// Users
router.use("/admins", adminsRoutes);
router.use("/teachers", teachersRoutes);
router.use("/students", studentsRoutes);
router.use("/parents", parentsRoutes);

export default router;
