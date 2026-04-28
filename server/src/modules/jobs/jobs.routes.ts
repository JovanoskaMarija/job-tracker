import { Router } from "express";
import { getJobs, createJob, deleteJob } from "./jobs.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getJobs);
router.post("/", authMiddleware, createJob);
router.delete("/:id", authMiddleware, deleteJob);

export default router;
