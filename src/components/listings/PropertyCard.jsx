import { Link } from "react-router-dom";
import { FiHeart, FiMapPin } from "react-icons/fi";

export default function PropertyCard({ property, layout = "grid" }) {
  return (
    <Link
      to={`/property/${property.id}`}
      className={`block bg-white rounded-xl2 shadow-soft hover:shadow-medium transition overflow-hidden ${
        layout === "list" ? "flex gap-4" : ""
      }`}
    >
      <div
        className={`${
          layout === "list" ? "w-1/3 h-48" : "w-full h-48"
        } relative`}
      >
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow">
          <FiHeart className="text-red-500" />
        </button>
      </div>

      <div className={`${layout === "list" ? "w-2/3" : ""} p-4`}>
        <h3 className="text-lg font-semibold">{property.title}</h3>

        <p className="flex items-center gap-2 text-gray-600 text-sm mt-1">
          <FiMapPin />
          {property.address}
        </p>

        <p className="text-teal text-xl font-bold mt-2">₹{property.price.toLocaleString()}</p>

        <div className="flex gap-4 text-sm text-gray-600 mt-3">
          <span>{property.bedrooms} Beds</span>
          <span>{property.bathrooms} Baths</span>
          <span>{property.area} sqft</span>
        </div>

        {layout === "grid" && (
          <div className="mt-3 text-sm text-gray-500 line-clamp-2">
            {property.description}
          </div>
        )}
      </div>
    </Link>
  );
}
