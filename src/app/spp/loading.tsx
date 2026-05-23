export default function SPPLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header skeleton */}
      <div className="h-10 bg-gray-200 rounded-xl w-48" />
      <div className="h-4 bg-gray-100 rounded w-32" />

      {/* Toolbar skeleton */}
      <div className="flex gap-3">
        <div className="h-10 bg-gray-200 rounded-xl flex-1" />
        <div className="h-10 bg-gray-200 rounded-xl w-32" />
        <div className="h-10 bg-gray-200 rounded-xl w-28" />
      </div>

      {/* Table skeleton */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-gray-50 border-b border-gray-100">
          {['NIS', 'Nama Siswa', 'Kelas', 'Status SPP', 'Aksi'].map((h) => (
            <div key={h} className="h-4 bg-gray-200 rounded w-3/4" />
          ))}
        </div>
        {/* Table rows */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 px-4 py-3.5 border-b border-gray-50">
            <div className="h-4 bg-gray-100 rounded w-16" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-12" />
            <div className="h-6 bg-gray-100 rounded-full w-16" />
            <div className="h-4 bg-gray-100 rounded w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
