import { useState } from "react";
import { useCreateJob } from "../features/jobs/useCreateJob";

interface CreateJobFormProps {
  onSuccess?: () => void;
}

export default function CreateJobForm({ onSuccess }: CreateJobFormProps) {
  const { mutate, isPending } = useCreateJob();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = () => {
    if (!title || !company) return;

    mutate({ title, company }, {
      onSuccess: () => {
        setTitle("");
        setCompany("");
        onSuccess?.();
      }
    });
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-100 rounded-lg md:rounded-2xl p-3 md:p-6 shadow-sm md:shadow-md">
      <div className="flex items-center gap-2 mb-2 md:mb-4">
        <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
          <svg className="w-3 h-3 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <h2 className="text-sm md:text-lg font-semibold text-gray-900">Add Job</h2>
      </div>

      <div className="flex flex-col gap-2 md:gap-3 md:flex-row">
        <input
          className="flex-1 px-3 py-2 md:py-3 md:px-4 bg-white border border-gray-200 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="Job title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="flex-1 px-3 py-2 md:py-3 md:px-4 bg-white border border-gray-200 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          disabled={isPending}
          className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 disabled:from-blue-400 disabled:to-teal-400 text-white font-semibold text-sm md:text-base rounded-lg md:rounded-xl transition-all transform hover:scale-105 disabled:hover:scale-100 duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
        >
          {isPending ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Adding...
            </div>
          ) : (
            "Add Job"
          )}
        </button>
      </div>
    </div>
  );
}
