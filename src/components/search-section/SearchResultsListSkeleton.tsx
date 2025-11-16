import SearchResultCardSkeleton from "./SearchResultCardSkeleton";

interface SearchResultsListSkeletonProps {
  count?: number;
}

export default function SearchResultsListSkeleton({
  count = 3,
}: SearchResultsListSkeletonProps) {
  return (
    <div className="flex-1">
      <div className="space-y-0">
        {Array.from({ length: count }).map((_, index) => (
          <SearchResultCardSkeleton
            key={index}
            showDivider={index < count - 1}
          />
        ))}
      </div>
    </div>
  );
}

