import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { getJobs } from "./jobs.controller";

const router = Router();

router.get("/", authMiddleware, getJobs);

export default router;
