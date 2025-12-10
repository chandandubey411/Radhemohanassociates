import { Link } from "react-router-dom";
import { FiPhone, FiMail } from "react-icons/fi";

export default function AgentCard({ agent }) {
  return (
    <div className="bg-white rounded-xl2 shadow-soft p-4 flex flex-col items-center text-center">
      <img
        src={agent.profileImage}
        alt={`Photo of ${agent.name}`}
        className="w-28 h-28 rounded-full object-cover mb-3"
      />

      <h3 className="text-lg font-semibold">{agent.name}</h3>
      <p className="text-sm text-gray-600">{agent.role}</p>

      <div className="mt-3 flex gap-3">
        <a
          href={`tel:${agent.phone}`}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50"
          aria-label={`Call ${agent.name}`}
        >
          <FiPhone /> <span className="text-sm">{agent.phone}</span>
        </a>

        <a
          href={`mailto:${agent.email}`}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50"
          aria-label={`Email ${agent.name}`}
        >
          <FiMail /> <span className="text-sm">Email</span>
        </a>
      </div>

      <Link
        to={`/agent/${agent.id}`}
        className="mt-4 text-sm text-teal hover:underline"
        aria-label={`View listings by ${agent.name}`}
      >
        View listings
      </Link>
    </div>
  );
}
