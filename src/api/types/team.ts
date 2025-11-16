/**
 * Team Member Types
 */

import { StrapiImage, StrapiMeta } from "./common";

export interface TeamMemberLocalization {
  id: number;
  documentId: string;
  name: string;
  position: string;
  phone: string;
  whatsapp: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
}

export interface TeamMemberItem {
  id: number;
  documentId: string;
  name: string;
  position: string;
  phone: string;
  whatsapp: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  locale: string;
  profile_picture: StrapiImage;
  localizations: TeamMemberLocalization[];
}

export interface TeamMembersResponse {
  data: TeamMemberItem[];
  meta: StrapiMeta;
}
