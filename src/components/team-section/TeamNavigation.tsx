import { ChevronLeft, ChevronRight } from "lucide-react";

interface TeamNavigationProps {
  onPrev: () => void;
  onNext: () => void;
}

export default function TeamNavigation({
  onPrev,
  onNext,
}: TeamNavigationProps) {
  return (
    <>
      <button
        onClick={onPrev}
        aria-label="Previous team member"
        className="absolute start-0 top-1/2 -translate-y-1/2 z-10 text-gray-700 hover:text-[#4B2615] transition-colors rtl:rotate-180"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
      </button>
      <button
        onClick={onNext}
        aria-label="Next team member"
        className="absolute end-0 top-1/2 -translate-y-1/2 z-10 text-gray-700 hover:text-[#4B2615] transition-colors rtl:rotate-180"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
      </button>
    </>
  );
}
