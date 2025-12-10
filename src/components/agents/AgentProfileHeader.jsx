import { useMemo } from "react";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function AgentProfileHeader({ agent, properties = [] }) {
  const listingsCount = useMemo(() => {
    if (!properties || properties.length === 0) return 0;
    return properties.filter((p) => p.agentId === agent.id).length;
  }, [agent, properties]);

  return (
    <div className="bg-white rounded-xl2 shadow-soft p-6 flex flex-col md:flex-row gap-6 items-center">
      <div className="flex items-center gap-6">
        <img
          src={agent.profileImage}
          alt={`Photo of ${agent.name}`}
          className="w-32 h-32 rounded-full object-cover"
        />

        <div>
          <h1 className="text-2xl font-semibold">{agent.name}</h1>
          <p className="text-sm text-gray-600">{agent.role}</p>

          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <a href={`tel:${agent.phone}`} className="inline-flex items-center gap-2 px-3 py-1 rounded-md border">
              <FiPhone /> {agent.phone}
            </a>
            <a href={`mailto:${agent.email}`} className="inline-flex items-center gap-2 px-3 py-1 rounded-md border">
              <FiMail /> Email
            </a>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md border">
              <FiMapPin /> Indirapuram
            </span>
          </div>
        </div>
      </div>

      <div className="ml-auto text-center md:text-right">
        <p className="text-3xl font-bold text-teal">{listingsCount}</p>
        <p className="text-sm text-gray-600">Active Listings</p>

        <div className="mt-4">
          <a
            href={`mailto:${agent.email}?subject=Interested in properties`}
            className="inline-block px-5 py-2 bg-teal text-white rounded-lg hover:bg-teal/90"
          >
            Contact Agent
          </a>
        </div>
      </div>
    </div>
  );
}
