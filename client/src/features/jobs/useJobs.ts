import { useQuery } from "@tanstack/react-query";
import { getJobs } from "./job.api";
import type { Job } from "./types";

export const useJobs = () => {
  return useQuery<Job[]>({
    queryKey: ["jobs"],
    queryFn: getJobs,
  });
};
