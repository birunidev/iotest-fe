import { Testimonial } from "./types";

export function getTestimonials(t: (key: string) => string): Testimonial[] {
  return [
    {
      id: 1,
      name: "Mohammed Saif",
      title: t("clients.ceo"),
      quote: t("testimonials.quote"),
      image: "/home-banner/home-banner-image.jpg",
    },
    {
      id: 2,
      name: "Mohammed Saif",
      title: t("clients.ceo"),
      quote: t("testimonials.quote"),
      image: "/home-banner/home-banner-image.jpg",
    },
    {
      id: 3,
      name: "Mohammed Saif",
      title: t("clients.ceo"),
      quote: t("testimonials.quote"),
      image: "/home-banner/home-banner-image.jpg",
    },
  ];
}

// Default for backward compatibility
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Mohammed Saif",
    title: "CEO/Company",
    quote:
      "With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.",
    image: "/home-banner/home-banner-image.jpg",
  },
  {
    id: 2,
    name: "Mohammed Saif",
    title: "CEO/Company",
    quote:
      "With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.",
    image: "/home-banner/home-banner-image.jpg",
  },
  {
    id: 3,
    name: "Mohammed Saif",
    title: "CEO/Company",
    quote:
      "With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.",
    image: "/home-banner/home-banner-image.jpg",
  },
];
