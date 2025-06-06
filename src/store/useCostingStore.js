// src/stores/useCostingStore.js
import { create } from 'zustand';

// define an “empty” section so every key always exists
const emptySection = { Total: 0 };

const initialCosting = {
  total:            0,
  Material:         { ...emptySection },
  Labour:           { ...emptySection },
  Utility:          { ...emptySection },
  Other_Expanses:   { ...emptySection },
  Miscellaneous:    { ...emptySection },
  Distribution:     { ...emptySection },
};

export const useCostingStore = create((set, get) => ({
  // start with a well‐shaped default
  costing: initialCosting,

  // initialize from fetched JSON
  setCosting: (data) => set({ costing: data }),

  // update a single item and recompute its section Total
  updateCost: (section, key, value) => {
    const costing = get().costing;
    if (!costing[section]) return;
    const updatedSection = { ...costing[section], [key]: value };

    // recompute Total (excluding the “Total” key itself)
    updatedSection.Total = Object.entries(updatedSection)
      .filter(([k]) => k !== 'Total')
      .reduce((sum, [, v]) => sum + v, 0);

    set({ costing: { ...costing, [section]: updatedSection } });
  },

  // helper to read a section's Total
  getSectionTotal: (section) => get().costing[section]?.Total || 0,
}));
