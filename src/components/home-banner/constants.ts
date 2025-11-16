import { BannerSlide } from "./types";

// Helper function to create slides with translations
export function getSlides(t: (key: string) => string): BannerSlide[] {
  return [
    {
      id: 1,
      title: t("banner.title"),
      description: t("banner.description"),
      image: "/home-banner/home-banner-image.jpg",
      backgroundImage: "/home-banner/home-banner-bg.jpg",
    },
    {
      id: 2,
      title: t("banner.title"),
      description: t("banner.description"),
      image: "/home-banner/home-banner-image.jpg",
      backgroundImage: "/home-banner/home-banner-bg.jpg",
    },
    {
      id: 3,
      title: t("banner.title"),
      description: t("banner.description"),
      image: "/home-banner/home-banner-image.jpg",
      backgroundImage: "/home-banner/home-banner-bg.jpg",
    },
    {
      id: 4,
      title: t("banner.title"),
      description: t("banner.description"),
      image: "/home-banner/home-banner-image.jpg",
      backgroundImage: "/home-banner/home-banner-bg.jpg",
    },
    {
      id: 5,
      title: t("banner.title"),
      description: t("banner.description"),
      image: "/home-banner/home-banner-image.jpg",
      backgroundImage: "/home-banner/home-banner-bg.jpg",
    },
  ];
}

// Default export for backward compatibility (will use default translations)
export const slides: BannerSlide[] = [
  {
    id: 1,
    title: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
    image: "/home-banner/home-banner-image.jpg",
    backgroundImage: "/home-banner/home-banner-bg.jpg",
  },
  {
    id: 2,
    title: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
    image: "/home-banner/home-banner-image.jpg",
    backgroundImage: "/home-banner/home-banner-bg.jpg",
  },
  {
    id: 3,
    title: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
    image: "/home-banner/home-banner-image.jpg",
    backgroundImage: "/home-banner/home-banner-bg.jpg",
  },
  {
    id: 4,
    title: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
    image: "/home-banner/home-banner-image.jpg",
    backgroundImage: "/home-banner/home-banner-bg.jpg",
  },
  {
    id: 5,
    title: "Lorem Ipsum",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
    image: "/home-banner/home-banner-image.jpg",
    backgroundImage: "/home-banner/home-banner-bg.jpg",
  },
];
