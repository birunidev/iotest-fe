"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/router";
import { slides } from "@/components/home-banner/constants";
import { FilterType, SearchResult } from "./types";
import { searchServices, searchTeams } from "@/api/search";
import StaticBanner from "./StaticBanner";
import SearchForm from "./SearchForm";
import FilterMenu from "./FilterMenu";
import SearchResultsList from "./SearchResultsList";
import SearchResultsListSkeleton from "./SearchResultsListSkeleton";
import Pagination from "./Pagination";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";

interface SearchSectionProps {
  initialQuery?: string;
  initialPage?: number;
  limit?: number;
}

export const SearchSection = ({
  initialQuery = "",
  initialPage = 1,
  limit = 3,
}: SearchSectionProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [filter, setFilter] = useState<FilterType>("service");
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pagination, setPagination] = useState<{
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const queryParam = (router.query.q as string) || "";
    const pageParam = parseInt((router.query.page as string) || "1", 10);

    setSearchQuery((prevQuery) => {
      if (queryParam !== prevQuery) {
        return queryParam;
      }
      return prevQuery;
    });

    setCurrentPage(pageParam);
  }, [router.query.q, router.query.page]);

  useEffect(() => {
    const currentQueryParam = (router.query.q as string) || "";
    if (currentQueryParam === searchQuery.trim()) {
      return;
    }

    const timeoutId = setTimeout(() => {
      const trimmedQuery = searchQuery.trim();
      const newQuery: Record<string, string | string[] | undefined> = {
        ...router.query,
      };

      if (trimmedQuery) {
        newQuery.q = trimmedQuery;
        newQuery.page = "1";
      } else {
        delete newQuery.q;
        newQuery.page = "1";
      }

      router.push(
        {
          pathname: router.pathname,
          query: newQuery,
        },
        undefined,
        { shallow: true }
      );
    }, 500); // Slightly longer debounce for URL updates

    return () => clearTimeout(timeoutId);
  }, [searchQuery, router]);

  useEffect(() => {
    const performSearch = async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        setPagination(null);
        return;
      }

      setIsLoading(true);
      try {
        let result: {
          data: SearchResult[];
          pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
          };
        };

        if (filter === "service") {
          result = await searchServices(
            searchQuery,
            locale,
            currentPage,
            limit
          );
        } else if (filter === "team") {
          result = await searchTeams(searchQuery, locale, currentPage, limit);
        } else {
          result = {
            data: [],
            pagination: { page: 1, pageSize: limit, pageCount: 0, total: 0 },
          };
        }

        setSearchResults(result.data);
        setPagination(result.pagination);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
        setPagination(null);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      performSearch();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [filter, searchQuery, locale, currentPage, limit]);

  const backgroundImage =
    slides[0]?.backgroundImage || "/home-banner/home-banner-bg.jpg";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(
        {
          pathname: router.pathname,
          query: { ...router.query, q: searchQuery.trim(), page: 1 },
        },
        undefined,
        { shallow: true }
      );
    }
  };

  const handlePageChange = (page: number) => {
    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, page },
      },
      undefined,
      { shallow: true }
    );
  };

  return (
    <>
      <StaticBanner backgroundImage={backgroundImage} />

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

          <div className="flex flex-col lg:flex-row gap-8">
            <FilterMenu activeFilter={filter} onFilterChange={setFilter} />
            {isLoading ? (
              <SearchResultsListSkeleton count={limit} />
            ) : (
              <div className="flex-1 flex flex-col">
                <SearchResultsList results={searchResults} />
                {pagination && (
                  <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.pageCount}
                    onPageChange={handlePageChange}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
