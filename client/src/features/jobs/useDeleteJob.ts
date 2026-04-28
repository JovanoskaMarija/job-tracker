import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteJob } from "./job.api";
import type { Job } from "./types";

export const useDeleteJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteJob,

    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: ["jobs"] });

      const previousJobs = queryClient.getQueryData<Job[]>(["jobs"]);

      queryClient.setQueryData<Job[]>(["jobs"], (old) => {
        if (!old) return [];

        return old.filter((job) => job.id !== id);
      });

      return { previousJobs };
    },

    onError: (_err, _id, context) => {
      queryClient.setQueryData(["jobs"], context?.previousJobs);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
};
