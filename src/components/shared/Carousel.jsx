import { useState, useEffect, useRef } from "react";

export default function Carousel({ images = [], autoPlay = false, interval = 4000 }) {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (autoPlay && images.length > 1) {
      timer.current = setInterval(() => {
        setIndex((i) => (i + 1) % images.length);
      }, interval);
      return () => clearInterval(timer.current);
    }
    return undefined;
  }, [autoPlay, images.length, interval]);

  useEffect(() => {
    // keyboard left/right
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  if (!images || images.length === 0) {
    return <div className="bg-gray-200 rounded-xl2 h-48 w-full" aria-hidden="true" />;
  }

  return (
    <div className="relative w-full">
      {/* Images */}
      <div className="overflow-hidden rounded-xl2">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src ?? img}
            srcSet={img.srcSet}
            alt={img.alt ?? `Slide ${i + 1}`}
            className={`w-full h-64 sm:h-96 object-cover transition-transform duration-500 ${
              i === index ? "translate-x-0" : i < index ? "-translate-x-full" : "translate-x-full"
            }`}
            style={{ transform: `translateX(${(i - index) * 100}%)` }}
            loading={i === index ? "eager" : "lazy"}
          />
        ))}
      </div>

      {/* Prev / Next */}
      {images.length > 1 && (
        <>
          <button
            aria-label="Previous slide"
            onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow"
          >
            ‹
          </button>

          <button
            aria-label="Next slide"
            onClick={() => setIndex((i) => (i + 1) % images.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow"
          >
            ›
          </button>

          {/* Dots */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-3 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-2 h-2 rounded-full ${i === index ? "bg-teal" : "bg-white/70"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
