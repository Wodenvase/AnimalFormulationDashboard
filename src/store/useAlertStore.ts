import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PriceAlert } from '../types';

interface AlertState {
  alerts: PriceAlert[];
  addAlert: (alert: Omit<PriceAlert, 'id' | 'created_at'>) => void;
  updateAlert: (id: string, updates: Partial<PriceAlert>) => void;
  deleteAlert: (id: string) => void;
  getActiveAlerts: () => PriceAlert[];
  getAlertsForIngredient: (ingredientId: string) => PriceAlert[];
  toggleAlert: (id: string) => void;
  clearAlerts: () => void;
}

export const useAlertStore = create<AlertState>()(
  persist(
    (set, get) => ({
      alerts: [],

      addAlert: (alert) =>
        set((state) => {
          const newAlert: PriceAlert = {
            ...alert,
            id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            created_at: new Date().toISOString()
          };
          return {
            alerts: [...state.alerts, newAlert]
          };
        }),

      updateAlert: (id, updates) =>
        set((state) => ({
          alerts: state.alerts.map((a) => (a.id === id ? { ...a, ...updates } : a))
        })),

      deleteAlert: (id) =>
        set((state) => ({
          alerts: state.alerts.filter((a) => a.id !== id)
        })),

      getActiveAlerts: () => {
        return get().alerts.filter((a) => a.is_active);
      },

      getAlertsForIngredient: (ingredientId) => {
        return get().alerts.filter((a) => a.ingredient_id === ingredientId);
      },

      toggleAlert: (id) =>
        set((state) => ({
          alerts: state.alerts.map((a) =>
            a.id === id ? { ...a, is_active: !a.is_active } : a
          )
        })),

      clearAlerts: () => set({ alerts: [] })
    }),
    {
      name: 'animal-feed-alerts'
    }
  )
);
