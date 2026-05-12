import CreateJobForm from "../components/CreateJobForm";
import JobSkeleton from "../features/jobs/components/JobSkeleton";
import { useDeleteJob } from "../features/jobs/useDeleteJob";
import { useJobs } from "../features/jobs/useJobs";
import { useUpdateJobStatus } from "../features/jobs/useUpdateJobStatus";
import { useDebounce } from "../hooks/useDebounce";
import { useSearchParams } from "react-router-dom";

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const status = searchParams.get("status") || "";
  const search = searchParams.get("search") || "";

  const debouncedSearch = useDebounce(search, 500);
  const limit = 10;

  const { data, isLoading } = useJobs(
    page,
    limit,
    status || undefined,
    debouncedSearch,
  );

  const { mutate: deleteJobMutation } = useDeleteJob();
  const { mutate: updateStatus } = useUpdateJobStatus();

  const updateParams = (
    updates: Record<string, string | number | undefined>,
  ) => {
    const params = Object.fromEntries(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === "") {
        delete params[key];
      } else {
        params[key] = String(value);
      }
    });

    setSearchParams(params);
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <JobSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Jobs</h1>

      <CreateJobForm />

      <div className="flex gap-3 items-center mb-4">
        <select
          value={status}
          onChange={(e) =>
            updateParams({
              status: e.target.value || undefined,
              page: 1,
            })
          }
          className="border p-2 rounded"
        >
          <option value="">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
        </select>

        <input
          value={search}
          onChange={(e) =>
            updateParams({
              search: e.target.value,
              page: 1,
            })
          }
          placeholder="Search jobs..."
          className="border p-2 rounded w-full"
        />
      </div>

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
                onClick={() => updateStatus({ id: job.id, status: "Applied" })}
              >
                Applied
              </button>
              <button
                onClick={() =>
                  updateStatus({ id: job.id, status: "Interview" })
                }
              >
                Interview
              </button>
              <button
                onClick={() => updateStatus({ id: job.id, status: "Offer" })}
              >
                Offer
              </button>
            </div>

            <button
              onClick={() => deleteJobMutation(job.id)}
              className="bg-red-500 text-white px-3 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-2 items-center mt-6">
        <button
          disabled={page === 1}
          onClick={() => updateParams({ page: page - 1 })}
        >
          Prev
        </button>

        <span>
          Page {page} / {data?.meta?.lastPage ?? 1}
        </span>

        <button
          disabled={page === data?.meta?.lastPage}
          onClick={() => updateParams({ page: page + 1 })}
        >
          Next
        </button>
      </div>
    </div>
  );
}
