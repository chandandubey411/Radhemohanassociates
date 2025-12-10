// src/pages/Listings.jsx
// add this import at the top with other imports
import propertiesData from "../data/properties.json";
import { useEffect, useMemo, useState } from "react";
import FiltersPanel from "../components/listings/FiltersPanel";
import GridView from "../components/listings/GridView";
import ListView from "../components/listings/ListView";
import SortMenu from "../components/listings/SortMenu";
import MapPlaceholder from "../components/shared/MapPlaceholder";
import SkeletonCard from "../components/shared/SkeletonCard";

/**
 * Listings page (search + filters)
 *
 * Features implemented:
 * - Fetch mock properties from /src/data/properties.json
 * - Filters (type, price min/max, bedrooms, bathrooms, area, amenities)
 * - View toggle (grid / list)
 * - Sorting (newest, price low->high, price high->low)
 * - Simple pagination (client-side)
 * - Map toggle (shows MapPlaceholder)
 *
 * Replace fetch('/src/data/properties.json') with your API endpoint when ready.
 */

const PAGE_SIZE = 6;

export default function Listings() {
  const [allProperties, setAllProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // filter state
  const [filters, setFilters] = useState({
    type: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    amenities: []
  });

  const [view, setView] = useState("grid"); // 'grid' or 'list'
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
  // If you want the JSON bundled (Option 2), simply set it directly.
  try {
    // defensive normalization (see below) — ensures numeric fields are numbers
    const normalized = (propertiesData || []).map((p, idx) => ({
      // keep existing fields, but coerce types we filter on
      id: p.id ?? idx + 1,
      title: p.title ?? p.name ?? `Property ${idx + 1}`,
      price: Number(p.price || 0),
      bedrooms: Number(p.bedrooms || 0),
      bathrooms: Number(p.bathrooms || 0),
      area: Number(p.area || 0),
      type: p.type ?? "",
      amenities: Array.isArray(p.amenities) ? p.amenities : (p.amenities ? [p.amenities] : []),
      ...p
    }));

    setAllProperties(normalized);
  } catch (err) {
    console.error("Failed to set properties from bundled JSON:", err);
    setAllProperties([]);
  } finally {
    setLoading(false);
  }
}, []);


  // filtered properties (memoized)
  const filtered = useMemo(() => {
    let list = [...allProperties];

    // property type
    if (filters.type) {
      list = list.filter((p) => p.type === filters.type);
    }

    // price
    if (filters.minPrice) {
      list = list.filter((p) => p.price >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      list = list.filter((p) => p.price <= Number(filters.maxPrice));
    }

    // bedrooms / bathrooms / area
    if (filters.bedrooms) {
      list = list.filter((p) => p.bedrooms >= Number(filters.bedrooms));
    }
    if (filters.bathrooms) {
      list = list.filter((p) => p.bathrooms >= Number(filters.bathrooms));
    }
    if (filters.area) {
      list = list.filter((p) => p.area >= Number(filters.area));
    }

    // amenities (all selected must be present)
    if (filters.amenities && filters.amenities.length > 0) {
      list = list.filter((p) =>
        filters.amenities.every((a) => p.amenities?.includes(a))
      );
    }

    // sorting
    if (sort === "newest") {
      list.sort((a, b) => b.id - a.id);
    } else if (sort === "low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [allProperties, filters, sort]);

  // pagination
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  useEffect(() => {
    // clamp page when filters change
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-semibold text-navy">Find properties</h1>

        <div className="flex items-center gap-3">
          <button
            className={`px-3 py-2 rounded-lg border ${view === "grid" ? "bg-teal text-white" : ""}`}
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
            aria-label="Grid view"
          >
            Grid
          </button>

          <button
            className={`px-3 py-2 rounded-lg border ${view === "list" ? "bg-teal text-white" : ""}`}
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            aria-label="List view"
          >
            List
          </button>

          <button
            className="px-3 py-2 rounded-lg border"
            onClick={() => setShowMap((s) => !s)}
            aria-pressed={showMap}
            aria-label="Toggle map"
          >
            {showMap ? "Hide map" : "Show map"}
          </button>
        </div>
      </header>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Filters column */}
        <aside className="md:col-span-1">
          <FiltersPanel filters={filters} setFilters={setFilters} />
        </aside>

        {/* Listings column */}
        <section className="md:col-span-3">
          <SortMenu sort={sort} setSort={setSort} />

          {/* map toggle */}
          {showMap && (
            <div className="mb-4">
              <MapPlaceholder query="Indirapuram Ghaziabad" />
            </div>
          )}

          {/* Listings content */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <div className="bg-white rounded-xl2 p-6 shadow-soft">
              <p className="text-gray-600">No results matched your filters.</p>
            </div>
          ) : (
            <div>
              {view === "grid" ? <GridView properties={paginated} /> : <ListView properties={paginated} />}

              {/* Pagination */}
              <nav
                className="mt-6 flex items-center justify-between"
                aria-label="Pagination"
              >
                <div className="text-sm text-gray-600">
                  Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} of {total} results
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-3 py-2 border rounded disabled:opacity-50"
                    aria-label="Previous page"
                  >
                    Prev
                  </button>

                  <span className="text-sm">
                    Page <strong>{page}</strong> / {totalPages}
                  </span>

                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-3 py-2 border rounded disabled:opacity-50"
                    aria-label="Next page"
                  >
                    Next
                  </button>
                </div>
              </nav>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
