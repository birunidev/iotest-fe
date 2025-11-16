import { FilterType } from "./types";

interface FilterMenuProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function FilterMenu({
  activeFilter,
  onFilterChange,
}: FilterMenuProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: "team", label: "Team" },
    { value: "services", label: "Services" },
  ];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Filter by</h3>
        <ul className="space-y-2">
          {filters.map((filter) => (
            <li key={filter.value}>
              <button
                onClick={() => onFilterChange(filter.value)}
                className={`w-full text-left px-4 py-2 rounded transition-colors ${
                  activeFilter === filter.value
                    ? "bg-[#4B2615] text-white"
                    : "text-[#4B2615] hover:bg-[#4B2615]/10"
                }`}
              >
                {filter.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
