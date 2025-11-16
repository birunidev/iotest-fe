import { BannerSlide as BannerSlideType } from "./types";
import BannerContent from "./BannerContent";
import ImageSection from "./ImageSection";

interface BannerSlideProps {
  slide: BannerSlideType;
}

export default function BannerSlide({ slide }: BannerSlideProps) {
  return (
    <div className="relative w-full h-full">
      {/* Background Image - Full */}
      {slide.backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
            style={{
              backgroundImage: `url(${slide.backgroundImage})`,
              backgroundSize: "cover",
              filter: "grayscale(100%)",
            }}
          />
          <div
            className="absolute inset-0 z-0"
            style={{
              background: `linear-gradient(180deg, rgba(75,38,21,0.28) 28%, rgba(75,38,21,0.68) 68%)`,
            }}
          />
        </>
      )}
      <div className="container mx-auto md:px-12 px-4 flex flex-col md:flex-row items-center h-full py-24 gap-6">
        {/* Left Column - Content */}
        <div className="relative z-10 w-full md:w-2/3 flex items-center">
          <BannerContent title={slide.title} description={slide.description} />
        </div>

        {/* Right Column - Image */}
        <div className="relative z-10 w-full md:w-1/3">
          <ImageSection imageUrl={slide.image} />
        </div>
      </div>
    </div>
  );
}
