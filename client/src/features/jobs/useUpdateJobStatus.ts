import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateJobStatus } from "./job.api";
import type { Job } from "./types";

export const useUpdateJobStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateJobStatus,

    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["jobs"] });

      const previousJobs = queryClient.getQueryData<Job[]>(["jobs"]);

      queryClient.setQueryData<Job[]>(["jobs"], (old) => {
        if (!old) return [];

        return old.map((job) => (job.id === id ? { ...job, status } : job));
      });

      return { previousJobs };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(["jobs"], context?.previousJobs);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
};
