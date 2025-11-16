import { Testimonial } from "./types";
import Image from "next/image";

interface ClientTestimonialCardProps {
  testimonial: Testimonial;
}

export default function ClientTestimonialCard({
  testimonial,
}: ClientTestimonialCardProps) {
  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 h-full">
      <div className="flex-shrink-0 w-full md:w-auto">
        <div className="relative w-[374px] h-[374px] rounded-lg overflow-hidden bg-white/10">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={374}
            height={374}
            className="object-cover"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <blockquote className="text-white/80 text-sm md:text-base lg:text-[24px] leading-relaxed mb-6 md:mb-8 flex-1 h-full">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        <div>
          <h3 className="text-white font-bold text-lg md:text-xl lg:text-2xl mb-1">
            {testimonial.name}
          </h3>
          <p className="text-white/80 text-sm md:text-base">
            {testimonial.title}
          </p>
        </div>
      </div>
    </div>
  );
}
