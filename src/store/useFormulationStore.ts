import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Formulation } from '../types';

interface FormulationState {
  formulations: Formulation[];
  addFormulation: (formulation: Omit<Formulation, 'id' | 'created_at' | 'updated_at'>) => void;
  updateFormulation: (id: string, updates: Partial<Formulation>) => void;
  deleteFormulation: (id: string) => void;
  getFormulation: (id: string) => Formulation | undefined;
  duplicateFormulation: (id: string) => void;
  clearFormulations: () => void;
}

export const useFormulationStore = create<FormulationState>()(
  persist(
    (set, get) => ({
      formulations: [],

      addFormulation: (formulation) =>
        set((state) => {
          const newFormulation: Formulation = {
            ...formulation,
            id: `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          return {
            formulations: [...state.formulations, newFormulation]
          };
        }),

      updateFormulation: (id, updates) =>
        set((state) => ({
          formulations: state.formulations.map((f) =>
            f.id === id
              ? { ...f, ...updates, updated_at: new Date().toISOString() }
              : f
          )
        })),

      deleteFormulation: (id) =>
        set((state) => ({
          formulations: state.formulations.filter((f) => f.id !== id)
        })),

      getFormulation: (id) => {
        return get().formulations.find((f) => f.id === id);
      },

      duplicateFormulation: (id) => {
        const formulation = get().getFormulation(id);
        if (formulation) {
          get().addFormulation({
            ...formulation,
            name: `${formulation.name} (Copy)`
          });
        }
      },

      clearFormulations: () => set({ formulations: [] })
    }),
    {
      name: 'animal-feed-formulations'
    }
  )
);
