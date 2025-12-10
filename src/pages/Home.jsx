// src/pages/Home.jsx
import { useEffect, useState } from "react";
import Hero from "../components/home/Hero";
import FeaturedListings from "../components/home/FeaturedListings";
import Stats from "../components/home/Stats";
import CTASection from "../components/home/CTASection";
import { Link } from "react-router-dom";
import SkeletonCard from "../components/shared/SkeletonCard";
import { MessageCircle } from "lucide-react";

// BUNDLED JSON import (Option 2) - this will be included in the build
import propertiesData from "../data/properties.json";

/**
 * Home page
 * - Bundles properties JSON so it works after build & deploy
 * - Defensive normalization of property fields to avoid filter/formatting issues
 */

export default function Home() {
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const phone = "919818900012"; // <-- replace with your full phone number (without +)
  const message = "Hello, I would like to know more about your services.";

  // for reference (screenshot you uploaded)
  const uploadedScreenshotLocalPath =
    "/mnt/data/ba7d8d3c-a4e7-4a4f-b6b8-0d24948ad0bf.png";

  useEffect(() => {
    try {
      // Defensive normalization: ensure fields we use are present and typed correctly
      const normalized = (propertiesData || []).map((p, idx) => {
        const priceNum =
          Number(String(p.price ?? 0).replace(/[^0-9.-]/g, "")) || 0;
        const bedroomsNum = Number(p.bedrooms ?? 0) || 0;
        const bathroomsNum = Number(p.bathrooms ?? 0) || 0;
        const areaNum = Number(p.area ?? 0) || 0;

        return {
          // preserve existing fields, but ensure safe defaults / types
          id: p.id ?? idx + 1,
          title: p.title ?? p.name ?? `Property ${idx + 1}`,
          address: p.address ?? "",
          price: priceNum,
          bedrooms: bedroomsNum,
          bathrooms: bathroomsNum,
          area: areaNum,
          images: Array.isArray(p.images)
            ? p.images
            : p.images
            ? [p.images]
            : [],
          type: p.type ?? "",
          amenities: Array.isArray(p.amenities)
            ? p.amenities
            : p.amenities
            ? [p.amenities]
            : [],
          ...p,
        };
      });

      // sort by id desc (newest first) and take 6
      const sorted = normalized.sort((a, b) => b.id - a.id).slice(0, 6);
      setLatest(sorted);

      // debug: confirm data bundled and normalized
      // On deployed site open DevTools Console to see this log.
      // If you don't see items here on the host, the bundle may not have updated.
      // Also ensures you can compare local vs deployed.
      // eslint-disable-next-line no-console
      console.log(
        "[Home] Loaded bundled properties count:",
        sorted.length,
        "sample:",
        sorted.slice(0, 3)
      );
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Failed to set properties from bundled JSON:", err);
      setLatest([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="mt-[30px] md:mt-0">
      <Hero />

      <main className="max-w-7xl mx-auto px-4">
        <section aria-labelledby="featured-heading" className="mt-8">
          <h2 id="featured-heading" className="sr-only">
            Featured listings
          </h2>
          <FeaturedListings />
        </section>

        <section aria-labelledby="latest-heading" className="mt-8">
          <div className="flex items-center justify-between">
            <h2
              id="latest-heading"
              className="text-2xl font-semibold text-navy"
            >
              Latest Listings
            </h2>
            <Link to="/listings" className="text-sm text-teal hover:underline">
              View all listings
            </Link>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))
              : latest.map((p) => (
                  <article key={p.id} aria-labelledby={`title-${p.id}`}>
                    <div className="bg-white rounded-xl2 shadow-soft overflow-hidden">
                      <img
                        src={p.images?.[0] ?? "/images/placeholder.jpg"}
                        alt={p.title}
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                      <div className="p-4">
                        <h3
                          id={`title-${p.id}`}
                          className="text-lg font-semibold"
                        >
                          {p.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {p.address}
                        </p>
                        <p className="text-teal text-lg font-bold mt-2">
                          ₹{Number(p.price || 0).toLocaleString()}
                        </p>
                        <div className="mt-3 flex gap-4 text-sm text-gray-600">
                          <span>{p.bedrooms ?? 0} Beds</span>
                          <span>{p.bathrooms ?? 0} Baths</span>
                          <span>{p.area ?? 0} sqft</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
          </div>
        </section>

        <section className="mt-12">
          <Stats />
        </section>

        <section className="mt-8">
          <CTASection />
        </section>

        <a
          href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="
            fixed bottom-5 right-5 
            h-14 w-14 
            rounded-full 
            bg-green-500 
            text-white 
            flex items-center justify-center 
            shadow-lg 
            hover:opacity-90 
            transition-all 
            z-50
          "
        >
          <MessageCircle className="h-7 w-7" />
        </a>

        <a
          href="tel:9818900012"
          className="fixed bottom-20 right-6 bg-green-500 hover:bg-green-600 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all z-50"
          aria-label="Call 9818900012"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="white"
            className="w-7 h-7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h.2a2 2 0 011.8 1.1l.6 1.2a2 2 0 01-.45 2.23L6.4 9.6a11.05 11.05 0 005.6 5.6l1.1-.8a2 2 0 012.2-.4l1.2.6A2 2 0 0121 18.8V19a2 2 0 01-2 2h-1C9.85 21 3 14.15 3 6V5z"
            />
          </svg>
        </a>
      </main>
    </div>
  );
}
