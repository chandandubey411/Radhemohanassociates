// src/components/home/Hero.jsx
import { useEffect, useRef } from "react";
import SearchBar from "./SearchBar";
import { motion } from "framer-motion";

/**
 * Parallax Hero - improved overlay + image fallback
 * Uses the external image URL you provided to avoid missing-local-image issues.
 */

const HERO_IMAGE =
  "https://thermohouse.ie/wp-content/uploads/2019/04/hero-image.jpg";

export default function Hero() {
  const imgRef = useRef(null);
  const wrapperRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    const wrapper = wrapperRef.current;
    if (!img || !wrapper) return;

    function update() {
      const rect = wrapper.getBoundingClientRect();
      const heroTop = rect.top + window.scrollY;
      const distance = window.scrollY - heroTop;
      const factor = 0.18; // subtle parallax
      const translateY = Math.round(distance * factor);

      img.style.transform = `translateY(${translateY}px) scale(${1 + Math.min(Math.abs(distance) * 0.00045, 0.035)})`;
    }

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative w-full h-[80vh] md:h-[85vh] overflow-hidden select-none"
      aria-label="Hero"
    >
      {/* Parallax Image: use img so external URL loads reliably */}
      <img
        ref={imgRef}
        src={HERO_IMAGE}
        alt="Beautiful modern home exterior"
        className="absolute inset-0 w-full h-full object-cover will-change-transform transition-transform duration-700"
        style={{
          filter: "blur(1.5px) contrast(0.95) brightness(0.7)",
          transform: "translateY(0px) scale(1)",
        }}
        loading="eager"
      />

      {/* Subtle gradient overlay (lighter than before) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,19,43,0.06) 0%, rgba(11,19,43,0.28) 60%, rgba(11,19,43,0.42) 100%)"
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-center px-4 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold leading-tight max-w-2xl drop-shadow"
        >
          Find Your Dream <span className="text-teal">Home</span> Today
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-xl mt-4 text-lg text-gray-200"
        >
          Discover the best properties in Indirapuram, Noida, and Ghaziabad with trusted real estate experts.
        </motion.p>

        {/* Glassmorphism search bar wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="mt-8"
        >
          <div className="backdrop-blur-sm bg-white/10 border border-white/10 rounded-2xl p-4 shadow-md">
            <SearchBar />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
