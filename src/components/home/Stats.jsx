import { useEffect, useState } from "react";

export default function Stats() {
  const [stats, setStats] = useState({
    properties: 0,
    agents: 0,
    customers: 0
  });

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setStats({
        properties: Math.min(i * 5, 150),
        agents: Math.min(i, 12),
        customers: Math.min(i * 20, 3000)
      });
      if (i >= 150) clearInterval(interval);
    }, 10);
  }, []);

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 text-center gap-10">

        <div>
          <p className="text-4xl font-bold text-teal">{stats.properties}+</p>
          <p className="text-charcoal mt-2">Properties Listed</p>
        </div>

        <div>
          <p className="text-4xl font-bold text-teal">{stats.agents}+</p>
          <p className="text-charcoal mt-2">Professional Agents</p>
        </div>

        <div>
          <p className="text-4xl font-bold text-teal">{stats.customers}+</p>
          <p className="text-charcoal mt-2">Happy Customers</p>
        </div>

      </div>
    </section>
  );
}
