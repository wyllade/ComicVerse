import { create } from "zustand";
import type { SeriesType } from "@/types/common";

interface SearchState {
  query: string;
  type: SeriesType | "";
  genre: string;
  sort: string;
  page: number;
  setQuery: (query: string) => void;
  setType: (type: SeriesType | "") => void;
  setGenre: (genre: string) => void;
  setSort: (sort: string) => void;
  setPage: (page: number) => void;
  reset: () => void;
}

const initialState = {
  query: "",
  type: "" as const,
  genre: "",
  sort: "popularity",
  page: 1,
};

export const useSearchStore = create<SearchState>()((set) => ({
  ...initialState,
  setQuery: (query) => set({ query, page: 1 }),
  setType: (type) => set({ type, page: 1 }),
  setGenre: (genre) => set({ genre, page: 1 }),
  setSort: (sort) => set({ sort, page: 1 }),
  setPage: (page) => set({ page }),
  reset: () => set(initialState),
}));
