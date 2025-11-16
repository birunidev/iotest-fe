export type FilterType = "all" | "team" | "services";

export interface SearchResult {
  id: number;
  title: string;
  description: string;
  type: "team" | "services";
}
