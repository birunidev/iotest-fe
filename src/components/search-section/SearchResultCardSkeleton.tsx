"use client";

interface SearchResultCardSkeletonProps {
  showDivider?: boolean;
}

export default function SearchResultCardSkeleton({
  showDivider = false,
}: SearchResultCardSkeletonProps) {
  return (
    <div>
      <div className="py-6">
        <div className="h-6 bg-gray-200 rounded-md mb-2 w-3/4 animate-pulse" />
        <div className="h-4 bg-gray-200 rounded-md mb-2 w-full animate-pulse" />
        <div className="h-4 bg-gray-200 rounded-md mb-3 w-5/6 animate-pulse" />
        <div className="h-4 bg-gray-200 rounded-md w-24 animate-pulse" />
      </div>
      {showDivider && <hr className="border-gray-200" />}
    </div>
  );
}
