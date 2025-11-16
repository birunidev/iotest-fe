export type FilterType = "team" | "service";

export interface SearchResult {
  id: number;
  title: string;
  description: string;
  type: "team" | "service";
  slug?: string;
}
