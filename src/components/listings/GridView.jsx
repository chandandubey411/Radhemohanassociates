import PropertyCard from "./PropertyCard";

export default function GridView({ properties }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} layout="grid" />
      ))}
    </div>
  );
}
