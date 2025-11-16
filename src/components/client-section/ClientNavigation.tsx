import { ChevronLeft, ChevronRight } from "lucide-react";

interface ClientNavigationProps {
  onPrev: () => void;
  onNext: () => void;
}

export default function ClientNavigation({
  onPrev,
  onNext,
}: ClientNavigationProps) {
  return (
    <div className="flex items-center justify-end gap-3 mt-6 md:mt-8">
      <button
        onClick={onPrev}
        aria-label="Previous testimonial"
        className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#4B2615] hover:bg-white transition-colors flex items-center justify-center border border-white/20 group rtl:rotate-180"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:text-[#4B2615]" />
      </button>
      <button
        onClick={onNext}
        aria-label="Next testimonial"
        className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#4B2615] hover:bg-white transition-colors flex items-center justify-center border border-white/20 group rtl:rotate-180"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:text-[#4B2615]" />
      </button>
    </div>
  );
}
