import { Router } from "express";
import {
  getJobs,
  createJob,
  deleteJob,
  updateJobStatus,
  getJobStats,
} from "./jobs.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getJobs);
router.post("/", authMiddleware, createJob);
router.delete("/:id", authMiddleware, deleteJob);
router.patch("/:id/status", authMiddleware, updateJobStatus);
router.get("/stats", authMiddleware, getJobStats);

export default router;
