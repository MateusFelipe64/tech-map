import { create } from 'zustand';
import type { Filters } from '@techmap/types';
import { DEFAULT_FILTERS } from '@techmap/types';

interface VagasStore {
  filters: Filters;
  setNivel: (nivel: Filters['nivel']) => void;
  toggleLabel: (label: string) => void;
  setQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useVagasStore = create<VagasStore>((set) => ({
  filters: { ...DEFAULT_FILTERS },

  setNivel: (nivel) =>
    set((state) => ({ filters: { ...state.filters, nivel } })),

  toggleLabel: (label) =>
    set((state) => {
      const labels = state.filters.labels.includes(label)
        ? state.filters.labels.filter((l) => l !== label)
        : [...state.filters.labels, label];
      return { filters: { ...state.filters, labels } };
    }),

  setQuery: (query) =>
    set((state) => ({ filters: { ...state.filters, query } })),

  resetFilters: () => set({ filters: { ...DEFAULT_FILTERS } }),
}));
