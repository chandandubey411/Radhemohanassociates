import PropertyCard from "./PropertyCard";

export default function ListView({ properties }) {
  return (
    <div className="flex flex-col gap-6">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} layout="list" />
      ))}
    </div>
  );
}
