interface FilterBarProps {
  current: "all" | "pending" | "completed";
  onChange: (filter: "all" | "pending" | "completed") => void;
  counts: { all: number; pending: number; completed: number };
}

function FilterBar({ current, onChange, counts }: FilterBarProps) {
  const filters = [
    { key: "all", label: "All", count: counts.all },
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "completed", label: "Completed", count: counts.completed },
  ] as const;

  return (
    <div className="filter-bar">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          className={`filter-btn ${current === key ? "active" : ""}`}
          onClick={() => onChange(key)}>
          {label}
          <span className="filter-count">{count}</span>
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
