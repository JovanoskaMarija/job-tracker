import { useState } from "react";
import CreateJobForm from "../components/CreateJobForm";
import { useDeleteJob } from "../features/jobs/useDeleteJob";
import { useJobs } from "../features/jobs/useJobs";
import { useUpdateJobStatus } from "../features/jobs/useUpdateJobStatus";

export default function JobsPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string | undefined>(undefined);

  const limit = 10;

  const { data, isLoading } = useJobs(page, limit, status);
  const { mutate: deleteJobMutation } = useDeleteJob();
  const { mutate: updateStatus } = useUpdateJobStatus();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Jobs</h1>

      <CreateJobForm />

      <div className="flex gap-3 items-center">
        <select
          value={status ?? ""}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value || undefined);
          }}
          className="border p-2 rounded"
        >
          <option value="">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
        </select>
      </div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-3">
          {data?.data?.map((job) => (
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
                  onClick={() =>
                    updateStatus({ id: job.id, status: "Applied" })
                  }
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
      )}

      <div className="flex gap-2 items-center mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm">
          Page {page} / {data?.meta?.lastPage ?? 1}
        </span>

        <button
          disabled={page === data?.meta?.lastPage}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
