import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import PropertyCard from "../listings/PropertyCard";

import "swiper/css";

export default function FeaturedListings() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetch("/src/data/properties.json")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data.filter((p) => p.featured));
      });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6 text-navy">Featured Listings</h2>

      <Swiper
        spaceBetween={24}
        slidesPerView={1.1}
        breakpoints={{
          640: { slidesPerView: 2.1 },
          1024: { slidesPerView: 3.1 }
        }}
      >
        {properties.map((p) => (
          <SwiperSlide key={p.id}>
            <PropertyCard property={p} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
