import { api } from "../../api/axios";
import type { CreateJobInput, Job, JobsResponse } from "./types";

export type GetJobsParams = {
  page: number;
  limit: number;
  status?: string;
};

export const getJobs = async ({
  page,
  limit,
  status,
}: {
  page: number;
  limit: number;
  status?: string;
}): Promise<JobsResponse> => {
  const res = await api.get("/jobs", {
    params: { page, limit, status },
  });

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
