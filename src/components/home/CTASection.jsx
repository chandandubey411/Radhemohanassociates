import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-8">

      {/* Sell Property */}
      <div className="bg-navy text-white p-10 rounded-xl2 shadow-soft">
        <h3 className="text-3xl font-semibold mb-4">List Your Property</h3>
        <p className="text-softgray mb-6">
          Want to sell or rent your home? Let us help you get the best deal.
        </p>
        <Link
          to="/contact"
          className="inline-block px-6 py-3 bg-teal text-white rounded-lg hover:bg-teal/80"
        >
          Contact Us
        </Link>
      </div>

      {/* Book Viewing */}
      <div className="bg-white p-10 rounded-xl2 shadow-soft border border-gray-200">
        <h3 className="text-3xl font-semibold text-navy mb-4">Book a Property Viewing</h3>
        <p className="text-gray-600 mb-6">
          Schedule a visit to your favorite property at your convenience.
        </p>
        <Link
          to="/listings"
          className="inline-block px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy/90"
        >
          Browse Listings
        </Link>
      </div>

    </section>
  );
}
