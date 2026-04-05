import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PriceEntry } from '../types';

interface PriceState {
  prices: PriceEntry[];
  addPrice: (price: Omit<PriceEntry, 'id'>) => void;
  updatePrice: (id: string, updates: Partial<PriceEntry>) => void;
  deletePrice: (id: string) => void;
  getPriceHistory: (ingredientId: string, days?: number) => PriceEntry[];
  getLatestPrice: (ingredientId: string) => PriceEntry | undefined;
  bulkAddPrices: (prices: Omit<PriceEntry, 'id'>[]) => void;
  clearPrices: () => void;
}

export const usePriceStore = create<PriceState>()(
  persist(
    (set, get) => ({
      prices: [],

      addPrice: (price) =>
        set((state) => {
          const newPrice: PriceEntry = {
            ...price,
            id: `price_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            date: price.date || new Date().toISOString(),
            currency: (price as any).currency || 'INR'
          };
          return {
            prices: [...state.prices, newPrice]
          };
        }),

      updatePrice: (id, updates) =>
        set((state) => ({
          prices: state.prices.map((p) => (p.id === id ? { ...p, ...updates } : p))
        })),

      deletePrice: (id) =>
        set((state) => ({
          prices: state.prices.filter((p) => p.id !== id)
        })),

      getPriceHistory: (ingredientId, days = 365) => {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);

        return get()
          .prices.filter(
            (p) =>
              p.ingredient_id === ingredientId &&
              new Date(p.date) >= cutoffDate
          )
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      },

      getLatestPrice: (ingredientId) => {
        const history = get()
          .prices.filter((p) => p.ingredient_id === ingredientId)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        return history[0];
      },

      bulkAddPrices: (prices) =>
        set((state) => {
          const newPrices: PriceEntry[] = prices.map((price) => ({
            ...price,
            id: `price_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            date: price.date || new Date().toISOString(),
            currency: (price as any).currency || 'INR'
          }));
          return {
            prices: [...state.prices, ...newPrices]
          };
        }),

      clearPrices: () => set({ prices: [] })
    }),
    {
      name: 'animal-feed-prices'
    }
  )
);
