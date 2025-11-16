import { ChevronLeft } from "lucide-react";

interface BannerNavigationProps {
  onClick: () => void;
}

export default function BannerNavigation({ onClick }: BannerNavigationProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Previous slide"
      className="text-white rtl:rotate-180"
    >
      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
    </button>
  );
}
