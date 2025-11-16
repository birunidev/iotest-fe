"use client";

import { useTranslations } from "next-intl";
import { FilterType } from "./types";

interface FilterMenuProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function FilterMenu({
  activeFilter,
  onFilterChange,
}: FilterMenuProps) {
  const t = useTranslations();
  const filters: { value: FilterType; labelKey: string }[] = [
    { value: "all", labelKey: "common.all" },
    { value: "team", labelKey: "search.team" },
    { value: "services", labelKey: "search.services" },
  ];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">{t("search.filterBy")}</h3>
        <ul className="space-y-2">
          {filters.map((filter) => (
            <li key={filter.value}>
              <button
                onClick={() => onFilterChange(filter.value)}
                className={`w-full text-start px-4 py-2 rounded transition-colors ${
                  activeFilter === filter.value
                    ? "bg-[#4B2615] text-white"
                    : "text-[#4B2615] hover:bg-[#4B2615]/10"
                }`}
              >
                {t(filter.labelKey)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
