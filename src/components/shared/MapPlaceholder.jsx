import { useState } from "react";

/**
 * MapPlaceholder - shows iframe embed or static image
 * Props:
 *  - query (string) (used for google maps iframe)
 */

export default function MapPlaceholder({ query = "512, 2nd floor ,Niti Khand 3 Indirapuram Ghaziabad 201014" }) {
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="bg-white rounded-xl2 shadow-soft p-4">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium">Location</h4>
        <button
          className="text-sm px-3 py-1 border rounded-lg"
          onClick={() => setShowMap((s) => !s)}
        >
          {showMap ? "Hide Map" : "Show Map"}
        </button>
      </div>

      {showMap ? (
        <div className="w-full h-64 rounded overflow-hidden">
          <iframe
            title="map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
            width="100%"
            height="100%"
            loading="lazy"
            className="border-0"
          />
        </div>
      ) : (
        <div className="w-full h-64 bg-gray-100 rounded flex items-center justify-center text-sm text-gray-500">
          Map preview hidden. Click “Show Map” to load.
        </div>
      )}
    </div>
  );
}
