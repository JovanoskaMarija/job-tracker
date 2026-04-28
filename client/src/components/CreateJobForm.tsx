import { useState } from "react";
import { useCreateJob } from "../features/jobs/useCreateJob";

export default function CreateJobForm() {
  const { mutate, isPending } = useCreateJob();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = () => {
    if (!title || !company) return;

    mutate({ title, company });

    setTitle("");
    setCompany("");
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <h2 className="font-semibold mb-3">Add Job</h2>

      <div className="flex gap-2">
        <input
          className="border p-2 rounded w-full"
          placeholder="Job title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          disabled={isPending}
          className="bg-blue-600 text-white px-4 rounded"
        >
          {isPending ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}
