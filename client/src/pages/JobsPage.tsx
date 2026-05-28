import { useState, useEffect } from "react";
import CreateJobForm from "../components/CreateJobForm";
import ConfirmDialog from "../components/ConfirmDialog";
import JobSkeleton from "../features/jobs/components/JobSkeleton";
import { useDeleteJob } from "../features/jobs/useDeleteJob";
import { useJobs } from "../features/jobs/useJobs";
import { useUpdateJobStatus } from "../features/jobs/useUpdateJobStatus";
import { useDebounce } from "../hooks/useDebounce";
import { useSearchParams } from "react-router-dom";

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{ isOpen: boolean; jobId: string | null; jobTitle: string; jobCompany: string }>({
    isOpen: false,
    jobId: null,
    jobTitle: "",
    jobCompany: "",
  });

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

  // Close modals on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showAddForm) setShowAddForm(false);
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [showAddForm]);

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Applied":
        return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200";
      case "Interview":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200";
      case "Offer":
        return "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200";
      default:
        return "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Applied":
        return "✓";
      case "Interview":
        return "🎯";
      case "Offer":
        return "🎉";
      default:
        return "•";
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-blue-50 via-white to-teal-50 p-4 md:p-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <JobSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const totalJobs = data?.meta?.total || 0;

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-teal-50 h-screen flex flex-col">
      {/* Decorative elements */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />
      <div className="fixed -bottom-8 left-20 w-72 h-72 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10" />

      {/* Header section - sticky on desktop */}
      <div className="flex-shrink-0 px-4 py-4 md:p-8 md:pb-4">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <div className="mb-4 md:mb-8">
            <h1 className="text-2xl md:text-5xl font-bold text-gray-900 mb-1 md:mb-2">My Jobs</h1>
            <p className="text-sm md:text-base text-gray-700">
              {totalJobs} application{totalJobs !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Create Job Form - Hidden on mobile, shown as modal */}
          <div className="mb-4 md:mb-8 hidden md:block">
            <CreateJobForm onSuccess={() => {}} />
          </div>

          {/* Mobile Add Job Button */}
          <button
            onClick={() => setShowAddForm(true)}
            className="md:hidden mb-4 w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Job
          </button>

          {/* Mobile Modal for Add Job Form */}
          {showAddForm && (
            <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setShowAddForm(false)} />
          )}
          {showAddForm && (
            <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl p-4 z-50 md:hidden max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Add New Job</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <CreateJobForm onSuccess={() => setShowAddForm(false)} />
            </div>
          )}

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-2 md:gap-4 mb-6 md:mb-8">
            <select
              value={status}
              onChange={(e) =>
                updateParams({
                  status: e.target.value || undefined,
                  page: 1,
                })
              }
              className="px-4 py-2 md:py-3 bg-white border border-gray-200 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">All Applications</option>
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
              placeholder="Search by title or company..."
              className="flex-1 px-4 py-2 md:py-3 bg-white border border-gray-200 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
        </div>
      </div>

      {/* Cards section - scrollable only on desktop */}
      <div className="flex-1 overflow-y-auto md:min-h-0 px-4 md:px-8 md:py-4">
        <div className="max-w-6xl mx-auto">
          {data?.data && data.data.length > 0 ? (
            <div className="grid gap-4 mb-8">
              {data.data.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-lg transition-all duration-200 p-6 md:p-8 group"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6">
                  {/* Left section - Job info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h2 className="text-xl md:text-2xl font-bold text-gray-900 truncate">
                          {job.title}
                        </h2>
                        <p className="text-lg text-gray-700 truncate">
                          {job.company}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getStatusColor(job.status)} flex items-center gap-1`}>
                        <span>{getStatusIcon(job.status)}</span>
                        {job.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatDate(job.appliedDate)}
                      </div>
                    </div>

                    {job.notes && (
                      <p className="mt-3 text-sm text-gray-700 line-clamp-2">
                        {job.notes}
                      </p>
                    )}
                  </div>

                  {/* Right section - Actions */}
                  <div className="flex flex-col md:flex-row gap-2 items-stretch md:items-center">
                    {/* Status dropdown */}
                    <div className="relative">
                      <button
                        onClick={() => setOpenMenu(openMenu === job.id ? null : job.id)}
                        className="w-full md:w-auto px-4 py-2.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-medium transition flex items-center justify-center gap-2"
                      >
                        <span>Update Status</span>
                        <svg className={`w-4 h-4 transition-transform ${openMenu === job.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </button>

                      {/* Dropdown menu */}
                      {openMenu === job.id && (
                        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10 overflow-hidden">
                          {["Applied", "Interview", "Offer"].map((s) => (
                            <button
                              key={s}
                              onClick={() => {
                                updateStatus({ id: job.id, status: s });
                                setOpenMenu(null);
                              }}
                              className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition flex items-center gap-2 ${
                                job.status === s
                                  ? "bg-gray-100 font-semibold text-gray-900"
                                  : "text-gray-900"
                              }`}
                            >
                              <span className="text-lg">{getStatusIcon(s)}</span>
                              {s}
                              {job.status === s && (
                                <svg className="w-4 h-4 ml-auto text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() =>
                        setDeleteDialog({
                          isOpen: true,
                          jobId: job.id,
                          jobTitle: job.title,
                          jobCompany: job.company,
                        })
                      }
                      className="px-4 py-2.5 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-700">Add your first job application to get started</p>
            </div>
          )}

          {/* Pagination */}
          {data?.data && data.data.length > 0 && (
            <div className="flex items-center justify-center gap-4 pt-8 border-t border-gray-200">
              <button
                disabled={page === 1}
                onClick={() => updateParams({ page: page - 1 })}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-900 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ← Previous
              </button>

              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">
                  Page <span className="font-semibold">{page}</span> of{" "}
                  <span className="font-semibold">{data?.meta?.lastPage ?? 1}</span>
                </span>
              </div>

              <button
                disabled={page === data?.meta?.lastPage}
                onClick={() => updateParams({ page: page + 1 })}
                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-900 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title="Delete Job"
        message={`Are you sure you want to delete "${deleteDialog.jobTitle}" at ${deleteDialog.jobCompany}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous={true}
        isLoading={false}
        onConfirm={() => {
          if (deleteDialog.jobId) {
            deleteJobMutation(deleteDialog.jobId);
          }
          setDeleteDialog({ isOpen: false, jobId: null, jobTitle: "", jobCompany: "" });
        }}
        onCancel={() =>
          setDeleteDialog({ isOpen: false, jobId: null, jobTitle: "", jobCompany: "" })
        }
      />
    </div>
  );
}
