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

export const deleteJob = async (id: string) => {
  const res = await api.delete(`/jobs/${id}`);
  return res.data;
};

export const updateJobStatus = async ({
  id,
  status,
}: {
  id: string;
  status: string;
}) => {
  const res = await api.patch(`/jobs/${id}/status`, { status });
  return res.data;
};
