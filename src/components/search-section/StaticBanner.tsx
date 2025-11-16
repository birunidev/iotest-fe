interface StaticBannerProps {
  backgroundImage?: string;
}

export default function StaticBanner({
  backgroundImage = "/home-banner/home-banner-bg.jpg",
}: StaticBannerProps) {
  return (
    <div className="relative w-full h-[400px] md:h-[500px]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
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
    </div>
  );
}
