import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getJobs } from "./job.api";
import type { JobsResponse } from "./types";

export const useJobs = (page: number, limit: number, status?: string) => {
  return useQuery<JobsResponse>({
    queryKey: ["jobs", page, limit, status],
    queryFn: () => getJobs({ page, limit, status }),
    placeholderData: keepPreviousData,
  });
};
