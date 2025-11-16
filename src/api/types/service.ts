/**
 * Service Types
 */

import { StrapiMeta } from "./common";
import { StrapiRichTextNode } from "./client";

/**
 * Extended Rich Text Node for Service Content
 * Supports both paragraph/heading nodes (with children) and list nodes (with list-item children)
 */
export interface ServiceRichTextNode
  extends Omit<StrapiRichTextNode, "children"> {
  children?: Array<
    | {
        text: string;
        type: string;
        bold?: boolean;
      }
    | {
        type: string;
        children?: Array<{
          text: string;
          type: string;
          bold?: boolean;
        }>;
      }
  >;
  items?: string[];
  format?: string;
}

/**
 * Basic Content Component
 */
export interface BasicContentComponent {
  __component: "content.basic-content";
  id: number;
  content: ServiceRichTextNode[];
}

/**
 * Repeatable Content Item in Content Section
 */
export interface RepeatableContentItem {
  id: number;
  content: ServiceRichTextNode[];
}

/**
 * Content Section Component
 */
export interface ContentSectionComponent {
  __component: "content.content-section";
  id: number;
  section_title: string;
  content?: ServiceRichTextNode[];
  repeatable_content?: RepeatableContentItem[];
}

/**
 * Union type for all content components
 */
export type ServiceContentComponent =
  | BasicContentComponent
  | ContentSectionComponent;

/**
 * Service Localization
 */
export interface ServiceLocalization {
  id: number;
  documentId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  slug: string;
}

/**
 * Service Item
 */
export interface ServiceItem {
  id: number;
  documentId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  slug: string;
  content: ServiceContentComponent[];
  localizations: ServiceLocalization[];
}

/**
 * Services API Response
 */
export interface ServicesResponse {
  data: ServiceItem[];
  meta: StrapiMeta;
}
