import { Router } from "express";
import { getJobs, createJob } from "./jobs.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getJobs);
router.post("/", authMiddleware, createJob);

export default router;
