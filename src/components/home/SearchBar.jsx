import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

/**
 * SearchBar.jsx
 * - Controlled inputs for: text query, property type, bedrooms
 * - Submits on Enter or Search button
 * - Calls onSearch(payload) if provided, otherwise does fallback navigation/logging
 *
 * Props:
 * - onSearch?: (payload) => void  // optional parent handler
 * - defaultValues?: { query, propertyType, bedrooms }
 */
export default function SearchBar({ onSearch, defaultValues = {} }) {
  const [query, setQuery] = useState(defaultValues.query || "");
  const [propertyType, setPropertyType] = useState(defaultValues.propertyType || "");
  const [bedrooms, setBedrooms] = useState(defaultValues.bedrooms || "");
  const [submitting, setSubmitting] = useState(false);

  const buildPayload = () => ({
    query: query.trim(),
    propertyType,
    bedrooms,
  });

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    // prevent double submits
    if (submitting) return;
    setSubmitting(true);

    const payload = buildPayload();

    try {
      if (typeof onSearch === "function") {
        // let parent handle (e.g., call API or navigate)
        await onSearch(payload);
      } else {
        // fallback behavior: navigate to /listings with query params
        const params = new URLSearchParams();
        if (payload.query) params.set("query", payload.query);
        if (payload.propertyType) params.set("type", payload.propertyType);
        if (payload.bedrooms) params.set("beds", payload.bedrooms);

        const url = `/listings${params.toString() ? "?" + params.toString() : ""}`;

        // prefer client navigation if SPA router exists (user can replace this)
        // Using window.location.href is the simplest universal fallback:
        window.location.href = url;
      }
    } catch (err) {
      // handle errors from onSearch if it throws
      // you can show a UI error here — for now we log
      // console.error("Search failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Property search"
      className="bg-white shadow-soft rounded-xl2 p-4 flex flex-col md:flex-row gap-4 md:items-center"
    >
      <label htmlFor="search-query" className="sr-only">
        Search location
      </label>
      <input
        id="search-query"
        name="query"
        type="search"
        placeholder="Search location (e.g., Indirapuram)"
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-slate-600"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <label htmlFor="property-type" className="sr-only">Property type</label>
      <select
        id="property-type"
        name="propertyType"
        aria-label="Property type"
        value={propertyType}
        onChange={(e) => setPropertyType(e.target.value)}
        className="px-4 pr-8 py-2 rounded-lg border border-gray-300 bg-white text-charcoal focus:ring-teal/40 focus:border-teal select-compact appearance-none"
      >
        <option value="">Property type</option>
        <option value="apartment">Apartment</option>
        <option value="penthouse">Penthouse</option>
        <option value="villa">Villa</option>
        <option value="independent-floor">Independent Floor</option>
        <option value="studio">Studio</option>
      </select>

      <label htmlFor="bedrooms" className="sr-only">Bedrooms</label>
      <select
        id="bedrooms"
        name="bedrooms"
        aria-label="Bedrooms"
        value={bedrooms}
        onChange={(e) => setBedrooms(e.target.value)}
        className="px-4 pr-8 py-2 rounded-lg border border-gray-300 bg-white text-charcoal focus:ring-2 focus:ring-teal/40 focus:border-teal appearance-none select-compact"
      >
        <option value="">Any beds</option>
        <option value="1">1 BHK</option>
        <option value="2">2 BHK</option>
        <option value="3">3 BHK</option>
        <option value="4">4+ BHK</option>
      </select>

      <button
        type="submit"
        disabled={submitting}
        aria-label="Search listings"
        className="flex items-center gap-2 bg-teal text-white px-6 py-3 rounded-lg hover:bg-teal/90 w-full md:w-auto justify-center disabled:opacity-60"
      >
        <FiSearch />
        {submitting ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
