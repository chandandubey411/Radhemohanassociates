// src/pages/Agents.jsx
import { useEffect, useState } from "react";
import AgentCard from "../components/agents/AgentCard";
import SkeletonCard from "../components/shared/SkeletonCard";

/**
 * Agents Page
 * Loads agents.json and displays agent cards.
 * You can replace the fetch path with your API later.
 */

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/src/data/agents.json")
      .then((res) => res.json())
      .then((data) => setAgents(data))
      .catch((e) => {
        console.error("Failed to load agents:", e);
        setAgents([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      
      <header className="mb-10">
        <h1 className="text-3xl font-semibold text-navy">Meet Our Agents</h1>
        <p className="text-gray-600 mt-2 max-w-lg">
          Our professional and experienced real estate consultants are ready
          to help you find your dream property.
        </p>
      </header>

      {/* Loading state */}
      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && agents.length === 0 && (
        <div className="bg-white p-6 rounded-xl2 shadow-soft text-center">
          <p className="text-gray-600">No agents available right now.</p>
        </div>
      )}

      {/* Agents grid */}
      {!loading && agents.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
}
