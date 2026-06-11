import { create } from "zustand";
import type { SeriesType } from "@/types/common";

interface FilterState {
  selectedTypes: SeriesType[];
  selectedGenres: string[];
  selectedStatus: string;
  yearRange: [number, number];
  ratingRange: [number, number];
  toggleType: (type: SeriesType) => void;
  toggleGenre: (genre: string) => void;
  setStatus: (status: string) => void;
  setYearRange: (range: [number, number]) => void;
  setRatingRange: (range: [number, number]) => void;
  clearAll: () => void;
}

const initialState = {
  selectedTypes: [] as SeriesType[],
  selectedGenres: [] as string[],
  selectedStatus: "",
  yearRange: [1980, 2030] as [number, number],
  ratingRange: [0, 5] as [number, number],
};

export const useFilterStore = create<FilterState>()((set) => ({
  ...initialState,
  toggleType: (type) =>
    set((state) => ({
      selectedTypes: state.selectedTypes.includes(type)
        ? state.selectedTypes.filter((t) => t !== type)
        : [...state.selectedTypes, type],
    })),
  toggleGenre: (genre) =>
    set((state) => ({
      selectedGenres: state.selectedGenres.includes(genre)
        ? state.selectedGenres.filter((g) => g !== genre)
        : [...state.selectedGenres, genre],
    })),
  setStatus: (status) => set({ selectedStatus: status }),
  setYearRange: (yearRange) => set({ yearRange }),
  setRatingRange: (ratingRange) => set({ ratingRange }),
  clearAll: () => set(initialState),
}));
