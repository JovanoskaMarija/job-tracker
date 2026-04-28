import { useJobs } from "../features/jobs/useJobs";
import CreateJobForm from "../components/CreateJobForm";

export default function JobsPage() {
  const { data, isLoading } = useJobs();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Jobs</h1>

      <CreateJobForm />

      <div className="space-y-3">
        {data?.map((job: any) => (
          <div key={job.id} className="border p-4 rounded bg-white">
            <h2 className="font-semibold">{job.title}</h2>
            <p>{job.company}</p>
            <p>Status: {job.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
