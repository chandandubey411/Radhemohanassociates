export default function SkeletonCard({ lines = 3 }) {
  return (
    <div className="bg-white rounded-xl2 p-4 shadow-soft animate-pulse">
      <div className="w-full h-40 bg-gray-200 rounded mb-4" />
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
      <div className="flex gap-2 mt-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="h-8 bg-gray-200 rounded w-1/3" />
        ))}
      </div>
    </div>
  );
}
