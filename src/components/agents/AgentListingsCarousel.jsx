import { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import PropertyCard from "../listings/PropertyCard";
import SkeletonCard from "../shared/SkeletonCard";

export default function AgentListingsCarousel({ agentId, properties = [] }) {
  const listings = useMemo(() => {
    if (!properties) return [];
    return properties.filter((p) => p.agentId === agentId);
  }, [agentId, properties]);

  if (!properties || properties.length === 0) {
    // show placeholders
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="bg-white rounded-xl2 p-6 shadow-soft">
        <p className="text-gray-600">No listings found for this agent.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Listings by this agent</h3>

      <Swiper spaceBetween={20} slidesPerView={1.1} breakpoints={{ 640: { slidesPerView: 2.1 }, 1024: { slidesPerView: 3 } }}>
        {listings.map((p) => (
          <SwiperSlide key={p.id}>
            <PropertyCard property={p} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
