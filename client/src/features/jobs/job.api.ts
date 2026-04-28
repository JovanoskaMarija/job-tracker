import { api } from "../../api/axios";
import type { CreateJobInput, Job } from "./types";

export const getJobs = async (): Promise<Job[]> => {
  const res = await api.get("/jobs");
  return res.data;
};

export const createJob = async (data: CreateJobInput): Promise<Job> => {
  const res = await api.post("/jobs", data);
  return res.data;
};
