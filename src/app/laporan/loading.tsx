export default function LaporanLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header */}
      <div className="h-8 bg-gray-200 rounded-xl w-44" />
      <div className="h-4 bg-gray-100 rounded w-56" />

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
        <div className="flex-1 h-9 bg-white rounded-lg shadow-sm" />
        <div className="flex-1 h-9 bg-transparent rounded-lg" />
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="h-10 bg-gray-200 rounded-xl flex-1" />
        <div className="h-10 bg-gray-200 rounded-xl w-28" />
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="h-3 bg-gray-100 rounded w-3/4 mb-3" />
            <div className="h-6 bg-gray-200 rounded w-1/2" />
          </div>
        ))}
      </div>

      {/* Charts skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="h-4 bg-gray-200 rounded w-32 mb-4" />
            <div className="h-48 bg-gray-100 rounded-xl" />
          </div>
        ))}
      </div>

      {/* Detail table skeleton */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <div className="h-4 bg-gray-200 rounded w-32 mb-4" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex justify-between py-2 border-b border-gray-50">
            <div className="h-4 bg-gray-100 rounded w-1/4" />
            <div className="h-4 bg-gray-100 rounded w-1/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
