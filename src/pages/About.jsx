// src/pages/About.jsx
import { useEffect, useState } from "react";
import AgentCard from "../components/agents/AgentCard";
import MapPlaceholder from "../components/shared/MapPlaceholder";
import SkeletonCard from "../components/shared/SkeletonCard";
import abouthero from '../images/about-hero.jpg' 

export default function About() {
  const [agents, setAgents] = useState([]);
  const [loadingAgents, setLoadingAgents] = useState(true);

  useEffect(() => {
    fetch("/src/data/agents.json")
      .then((r) => r.json())
      .then((data) => setAgents(data))
      .catch((err) => {
        console.error("Failed to load agents (mock):", err);
        setAgents([]);
      })
      .finally(() => setLoadingAgents(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* HERO */}
      <header className="bg-white rounded-xl2 shadow-soft p-8 lg:p-12 mb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif text-navy leading-tight">
              About <span className="text-teal">Radhe Mohan Associates</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-xl">
              We help families, investors and businesses find the perfect property in Indirapuram,
              Ghaziabad, and neighboring areas. With local market expertise and a client-first
              approach, our team simplifies the search, negotiation and closing process.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/listings"
                className="inline-block px-6 py-3 bg-teal text-white rounded-lg shadow hover:bg-teal/90"
              >
                Browse Listings
              </a>
              <a
                href="/contact"
                className="inline-block px-6 py-3 border rounded-lg hover:bg-gray-50"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="h-64 rounded-xl2 bg-gradient-to-br from-teal/20 to-sand overflow-hidden shadow">
              <img
                // src="/images/hero/about-hero.jpg"
                src={abouthero}
                alt="Radhe Mohan Associates team and office"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </header>

      {/* MISSION / VALUES */}
      <section className="grid md:grid-cols-3 gap-6 mb-10">
        <article className="bg-white p-6 rounded-xl2 shadow-soft">
          <h2 className="text-2xl font-semibold text-navy">Our Mission</h2>
          <p className="mt-3 text-gray-600">
            To provide transparent, trustworthy and timely real estate services — helping clients
            make confident decisions backed by local knowledge and personalized guidance.
          </p>
        </article>

        <article className="bg-white p-6 rounded-xl2 shadow-soft">
          <h2 className="text-2xl font-semibold text-navy">Our Values</h2>
          <ul className="mt-3 space-y-2 text-gray-600">
            <li><strong>Integrity:</strong> honest, clear communication at every step.</li>
            <li><strong>Client-first:</strong> tailored solutions based on real needs.</li>
            <li><strong>Expertise:</strong> data-driven market insights and negotiation.</li>
          </ul>
        </article>

        <article className="bg-white p-6 rounded-xl2 shadow-soft">
          <h2 className="text-2xl font-semibold text-navy">How We Work</h2>
          <ol className="mt-3 space-y-2 text-gray-600 list-decimal list-inside">
            <li>Understand your goals and budget.</li>
            <li>Shortlist ideal properties and arrange viewings.</li>
            <li>Negotiate terms and help with documentation until closing.</li>
          </ol>
        </article>
      </section>

      {/* STATS */}
      <section className="bg-white p-6 rounded-xl2 shadow-soft mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-4xl font-bold text-teal">150+</p>
            <p className="mt-2 text-gray-600">Properties Listed</p>
          </div>

          <div>
            <p className="text-4xl font-bold text-teal">12</p>
            <p className="mt-2 text-gray-600">Professional Agents</p>
          </div>

          <div>
            <p className="text-4xl font-bold text-teal">3000+</p>
            <p className="mt-2 text-gray-600">Happy Clients</p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-navy mb-4">Meet Our Team</h2>
        <p className="text-gray-600 mb-6 max-w-2xl">
          Our agents combine deep local knowledge with a client-first approach — from first-time
          buyers to seasoned investors.
        </p>

        {loadingAgents ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : agents.length === 0 ? (
          <div className="bg-white p-6 rounded-xl2 shadow-soft text-center text-gray-600">
            No agents available right now.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((a) => <AgentCard key={a.id} agent={a} />)}
          </div>
        )}
      </section>

      {/* OFFICE & CONTACT */}
      <section className="grid md:grid-cols-2 gap-6 items-start mb-12">
        <div className="bg-white p-6 rounded-xl2 shadow-soft">
          <h3 className="text-xl font-semibold text-navy">Our Office</h3>
          <p className="text-gray-600 mt-3">
            Radhe Mohan Associates<br />
            512, 2nd Floor, Niti Khand 3<br />
            Opposite D Mall, Indirapuram, Ghaziabad 201014
          </p>

          <div className="mt-4">
            <a href="tel:9818900012" className="inline-block mr-3 px-4 py-2 border rounded-lg">Call: 9818900012</a>
            <a href="mailto:associatesradhemohan@gmail.com" className="inline-block px-4 py-2 bg-teal text-white rounded-lg">Email Us</a>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <strong>Business hours:</strong>
            <div>Mon - Sat: 9:30 AM - 7:00 PM</div>
            <div>Sun: By appointment</div>
          </div>
        </div>

        <div>
          <MapPlaceholder query="512, Indirapuram Ghaziabad" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white rounded-xl2 p-8 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold">Ready to find your next home?</h3>
            <p className="text-softgray mt-2">Contact our team for a free consultation and personalized shortlist.</p>
          </div>

          <div className="flex gap-3">
            <a href="/listings" className="px-5 py-3 bg-teal text-white rounded-lg">Browse Listings</a>
            <a href="/contact" className="px-5 py-3 border rounded-lg bg-white/10 hover:bg-white/20">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
