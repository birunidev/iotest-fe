import { SearchResult } from "./types";
import SearchResultCard from "./SearchResultCard";

interface SearchResultsListProps {
  results: SearchResult[];
}

export default function SearchResultsList({ results }: SearchResultsListProps) {
  if (results.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">No results found</div>
    );
  }

  return (
    <div className="flex-1">
      <div className="space-y-0">
        {results.map((result, index) => (
          <SearchResultCard
            key={result.id}
            result={result}
            showDivider={index < results.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
