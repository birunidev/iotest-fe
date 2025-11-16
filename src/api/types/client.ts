/**
 * Client/Testimonial Types
 */

import { StrapiImage, StrapiMeta } from "./common";

/**
 * Strapi Rich Text Node Structure
 */
export interface StrapiRichTextNode {
  type: string;
  children: Array<{
    text: string;
    type: string;
  }>;
}

export interface ClientLocalization {
  id: number;
  documentId: string;
  description: StrapiRichTextNode[];
  name: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface ClientItem {
  id: number;
  documentId: string;
  description: StrapiRichTextNode[];
  name: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  picture: StrapiImage;
  localizations: ClientLocalization[];
}

export interface ClientsResponse {
  data: ClientItem[];
  meta: StrapiMeta;
}

