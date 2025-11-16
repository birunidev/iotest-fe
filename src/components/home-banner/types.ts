export interface BannerSlide {
  id: number;
  title: string;
  description: string;
  image: string;
  backgroundImage?: string;
  readMoreLink: string;
  readMoreLinkType: "internal" | "external";
  readMoreLinkTitle: string;
}
