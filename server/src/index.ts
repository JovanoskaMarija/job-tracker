import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import jobsRoutes from "./modules/jobs/jobs.routes";
import authRoutes from "./modules/auth/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

app.use("/auth", authRoutes);
app.use("/jobs", jobsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log("DB URL:", process.env.DATABASE_URL);
