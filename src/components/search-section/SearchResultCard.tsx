"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { SearchResult } from "./types";

interface SearchResultCardProps {
  result: SearchResult;
  showDivider?: boolean;
}

export default function SearchResultCard({
  result,
  showDivider = false,
}: SearchResultCardProps) {
  const t = useTranslations();

  const getLink = () => {
    if (result.type === "service" && result.slug) {
      return `/services/${result.slug}`;
    }
    return "#";
  };

  return (
    <div>
      <div className="py-6">
        <h4 className="text-lg font-medium text-gray-900 mb-2">
          {result.title}
        </h4>
        <p className="text-gray-600 mb-3">{result.description}</p>
        <Link
          href={getLink()}
          className="text-gray-800 underline hover:text-gray-600 transition-colors"
        >
          {t("common.readMore")}
        </Link>
      </div>
      {showDivider && <hr className="border-gray-200" />}
    </div>
  );
}
