export default function PemasukanLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header */}
      <div className="h-8 bg-gray-200 rounded-xl w-36" />
      <div className="h-4 bg-gray-100 rounded w-48" />

      {/* Date range picker skeleton */}
      <div className="flex gap-3">
        <div className="h-10 bg-gray-200 rounded-xl flex-1" />
        <div className="h-10 bg-gray-200 rounded-xl flex-1" />
      </div>

      {/* Toolbar */}
      <div className="flex gap-3 justify-between">
        <div className="h-10 bg-gray-200 rounded-xl flex-1" />
        <div className="flex items-center gap-3">
          <div className="h-4 bg-gray-200 rounded w-24" />
          <div className="h-10 bg-gray-200 rounded-xl w-28" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-gray-50 border-b border-gray-100">
          {['Tanggal', 'Kategori', 'Keterangan', 'Jumlah', 'Aksi'].map((h) => (
            <div key={h} className="h-4 bg-gray-200 rounded w-3/4" />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 px-4 py-3.5 border-b border-gray-50">
            <div className="h-4 bg-gray-100 rounded w-20" />
            <div className="h-6 bg-gray-100 rounded-full w-16" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-24" />
            <div className="h-4 bg-gray-100 rounded w-12" />
          </div>
        ))}
      </div>
    </div>
  );
}
