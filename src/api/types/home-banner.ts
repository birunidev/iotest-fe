/**
 * Home Banner Types
 */

import { StrapiImage, StrapiMeta } from "./common";

export interface HomeBannerReadMoreButton {
  id: number;
  read_more_button_title: string;
  read_more_button_link_type: "external" | "internal";
  read_more_button_link: string;
}

export interface HomeBannerLocalization {
  id: number;
  documentId: string;
  home_banner_title: string;
  home_banner_subtitle: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface HomeBannerItem {
  id: number;
  documentId: string;
  home_banner_title: string;
  home_banner_subtitle: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  home_banner_background: StrapiImage;
  home_banner_image: StrapiImage;
  read_more_button: HomeBannerReadMoreButton;
  localizations: HomeBannerLocalization[];
}

export interface HomeBannersResponse {
  data: HomeBannerItem[];
  meta: StrapiMeta;
}
