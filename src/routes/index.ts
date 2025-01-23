import { Router } from "express";

import {
  roomRoutes,
  authRoutes,
  examsRoutes,
  eventsRoutes,
  adminsRoutes,
  uploadRoutes,
  classesRoutes,
  subjectRoutes,
  lessonsRoutes,
  parentsRoutes,
  resultsRoutes,
  teachersRoutes,
  studentsRoutes,
  analyticsRoutes,
  assignmentsRoutes,
  attendancesRoutes,
  announcementsRoutes,
} from "./api";

const router = Router();

router.use("/auth", authRoutes);
router.use("/rooms", roomRoutes);
router.use("/exams", examsRoutes);
router.use("/events", eventsRoutes);
router.use("/upload", uploadRoutes);
router.use("/classes", classesRoutes);
router.use("/lessons", lessonsRoutes);
router.use("/results", resultsRoutes);
router.use("/subjects", subjectRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/assignments", assignmentsRoutes);
router.use("/attendances", attendancesRoutes);
router.use("/announcements", announcementsRoutes);

// Users
router.use("/admins", adminsRoutes);
router.use("/teachers", teachersRoutes);
router.use("/students", studentsRoutes);
router.use("/parents", parentsRoutes);

export default router;
