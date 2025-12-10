export default function SortMenu({ sort, setSort }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-sm text-gray-600">Sort by:</span>

      <select
        className="border px-3 py-2 rounded-lg"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );
}
