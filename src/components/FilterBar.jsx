import Button from "./button";

export default function FilterBar({ filter, setFilter, categories }) {
  const filters = ["All", "Active", "Completed", ...categories];

  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((f) => (
        <Button
          key={f}
          variant={filter === f ? "primary" : "secondary"}
          onClick={() => setFilter(f)}
        >
          {f}
        </Button>
      ))}
    </div>
  );
}