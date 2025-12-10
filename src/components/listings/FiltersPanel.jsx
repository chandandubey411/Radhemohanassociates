import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function FiltersPanel({ filters, setFilters }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-white shadow-soft rounded-xl2 p-4 mb-6 border border-gray-200">
      {/* Dropdown Toggle for Mobile */}
      <button
        className="w-full flex justify-between items-center md:hidden mb-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-lg font-semibold">Filters</span>
        <FiChevronDown
          className={`transform transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Filter Fields */}
      <div className={`${open ? "block" : "hidden"} md:block space-y-4`}>
        {/* Property Type */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Property Type</label>
          <select
            className="border rounded-lg px-3 py-2"
            value={filters.type}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, type: e.target.value }))
            }
          >
            <option value="">Any</option>
            <option value="Apartment">Apartment</option>
            <option value="Penthouse">Penthouse</option>
            <option value="Villa">Villa</option>
          </select>
        </div>

        {/* Price Range */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Price Range (₹)</label>

          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min"
              className="border rounded-lg px-3 py-2 w-1/2"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, minPrice: e.target.value }))
              }
            />
            <input
              type="number"
              placeholder="Max"
              className="border rounded-lg px-3 py-2 w-1/2"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, maxPrice: e.target.value }))
              }
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Bedrooms</label>
          <select
            className="border rounded-lg px-3 py-2"
            value={filters.bedrooms}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, bedrooms: e.target.value }))
            }
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

        {/* Bathrooms */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Bathrooms</label>
          <select
            className="border rounded-lg px-3 py-2"
            value={filters.bathrooms}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, bathrooms: e.target.value }))
            }
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>

        {/* Area */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Min Area (sqft)</label>
          <input
            type="number"
            className="border rounded-lg px-3 py-2"
            placeholder="e.g., 800"
            value={filters.area}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, area: e.target.value }))
            }
          />
        </div>

        {/* Amenities */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Amenities</label>

          <div className="grid grid-cols-2 gap-2 mt-2">
            {["Parking", "Swimming Pool", "Gym", "Clubhouse", "Lift"].map(
              (amenity) => (
                <label key={amenity} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => {
                      setFilters((prev) => {
                        const exists = prev.amenities.includes(amenity);
                        return {
                          ...prev,
                          amenities: exists
                            ? prev.amenities.filter((a) => a !== amenity)
                            : [...prev.amenities, amenity]
                        };
                      });
                    }}
                  />
                  <span className="text-sm">{amenity}</span>
                </label>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
