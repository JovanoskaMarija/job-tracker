import { useJobs } from "../features/jobs/useJobs";

export default function JobsPage() {
  const { data, isLoading, error } = useJobs();

  if (isLoading) {
    return <p className="p-4">Loading jobs...</p>;
  }

  if (error) {
    return <p className="p-4 text-red-500">Failed to load jobs</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Jobs</h1>

      <div className="space-y-3">
        {data?.map((job: any) => (
          <div
            key={job.id}
            className="border p-4 rounded-lg shadow-sm bg-white"
          >
            <h2 className="font-semibold">{job.title}</h2>
            <p className="text-sm text-gray-600">{job.company}</p>
            <p className="text-sm">Status: {job.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
