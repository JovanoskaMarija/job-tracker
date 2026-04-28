import CreateJobForm from "../components/CreateJobForm";
import { useDeleteJob } from "../features/jobs/useDeleteJob";
import { useJobs } from "../features/jobs/useJobs";
import { useUpdateJobStatus } from "../features/jobs/useUpdateJobStatus";

export default function JobsPage() {
  const { data, isLoading } = useJobs();
  const { mutate: deleteJobMutation } = useDeleteJob();
  const { mutate: updateStatus } = useUpdateJobStatus();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Jobs</h1>

      <CreateJobForm />

      <div className="space-y-3">
        {data?.map((job) => (
          <div
            key={job.id}
            className="border p-4 rounded bg-white flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">{job.title}</h2>
              <p>{job.company}</p>
              <p>Status: {job.status}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => updateStatus({ id: job.id, status: "Applied" })}
                className="px-2 py-1 text-sm border rounded"
              >
                Applied
              </button>

              <button
                onClick={() =>
                  updateStatus({ id: job.id, status: "Interview" })
                }
                className="px-2 py-1 text-sm border rounded"
              >
                Interview
              </button>

              <button
                onClick={() => updateStatus({ id: job.id, status: "Offer" })}
                className="px-2 py-1 text-sm border rounded"
              >
                Offer
              </button>
            </div>

            <button
              onClick={() => deleteJobMutation(job.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
