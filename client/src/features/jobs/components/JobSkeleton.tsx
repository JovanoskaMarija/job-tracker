export default function JobSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-md p-6 md:p-8 animate-pulse">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6">
        {/* Left section - Job info skeleton */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex-1">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            </div>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-full w-24" />
          </div>

          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
        </div>

        {/* Right section - Actions skeleton */}
        <div className="flex flex-col md:flex-row gap-2 items-stretch md:items-center">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-full md:w-32" />
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-full md:w-20" />
        </div>
      </div>
    </div>
  );
}
