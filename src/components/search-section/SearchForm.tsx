"use client";

import { useTranslations } from "next-intl";

interface SearchFormProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SearchForm({
  searchQuery,
  onSearchChange,
  onSubmit,
}: SearchFormProps) {
  const t = useTranslations();
  return (
    <form onSubmit={onSubmit} className="mb-8  max-w-2xl w-full">
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("search.placeholder")}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
        <button
          type="submit"
          className="px-8 py-3 bg-[#4B2615] text-white rounded-lg hover:bg-[#5a2f1c] transition-colors"
        >
          {t("common.search")}
        </button>
      </div>
    </form>
  );
}
