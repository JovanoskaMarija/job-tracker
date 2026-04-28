import { Router } from "express";
import {
  getJobs,
  createJob,
  deleteJob,
  updateJobStatus,
} from "./jobs.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getJobs);
router.post("/", authMiddleware, createJob);
router.delete("/:id", authMiddleware, deleteJob);
router.patch("/:id/status", authMiddleware, updateJobStatus);

export default router;
