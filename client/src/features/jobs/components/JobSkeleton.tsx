export default function JobSkeleton() {
  return (
    <div className="border p-4 rounded bg-white flex justify-between items-center animate-pulse">
      {/* left content */}
      <div className="space-y-2 w-1/2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
      </div>

      {/* buttons */}
      <div className="flex gap-2">
        <div className="h-8 w-20 bg-gray-200 rounded" />
        <div className="h-8 w-20 bg-gray-200 rounded" />
        <div className="h-8 w-20 bg-gray-200 rounded" />
      </div>

      {/* delete button */}
      <div className="h-8 w-20 bg-gray-200 rounded" />
    </div>
  );
}
