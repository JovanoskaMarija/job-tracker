import { useQuery } from "@tanstack/react-query";
import { getJobs } from "./job.api";

export const useJobs = () => {
  return useQuery({
    queryKey: ["jobs"],
    queryFn: getJobs,
  });
};
