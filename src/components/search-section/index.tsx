"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { slides } from "@/components/home-banner/constants";
import { FilterType } from "./types";
import { mockSearchResults } from "./constants";
import StaticBanner from "./StaticBanner";
import SearchForm from "./SearchForm";
import FilterMenu from "./FilterMenu";
import SearchResultsList from "./SearchResultsList";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

export const SearchSection = () => {
  const t = useTranslations();
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter results based on selected filter
  const filteredResults = useMemo(() => {
    return filter === "all"
      ? mockSearchResults
      : mockSearchResults.filter((result) => result.type === filter);
  }, [filter]);

  // Filter by search query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return filteredResults;
    }
    const query = searchQuery.toLowerCase();
    return filteredResults.filter(
      (result) =>
        result.title.toLowerCase().includes(query) ||
        result.description.toLowerCase().includes(query)
    );
  }, [filteredResults, searchQuery]);

  const backgroundImage =
    slides[0]?.backgroundImage || "/home-banner/home-banner-bg.jpg";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search submission
  };

  return (
    <>
      {/* Static Banner Background */}
      <StaticBanner backgroundImage={backgroundImage} />

      {/* Search Form Section */}
      <div className="bg-white py-8 md:py-12 px-4 md:px-8 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <Link
            href="/"
            className="flex items-center mb-3 gap-2 text-[#4B2615] rtl:flex-row-reverse"
          >
            <ChevronLeft />
            {t("common.back")}
          </Link>
          <div className="flex justify-end">
            <SearchForm
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Main Content Area */}
          <div className="flex flex-col lg:flex-row gap-8">
            <FilterMenu activeFilter={filter} onFilterChange={setFilter} />
            <SearchResultsList results={searchResults} />
          </div>
        </div>
      </div>
    </>
  );
};
