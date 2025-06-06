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

export const usetempCostingStore = create((set, get) => ({
  // start with a well‐shaped default
  costing: initialCosting,

  // Initialize with data and calculate total
  setCosting: (data) => {
    const initialTotal = Object.entries(data)
      .filter(([key, value]) => key !== 'total' && typeof value === 'object')
      .reduce((sum, [, section]) => sum + (section.Total || 0), 0);

    set({ 
      costing: {
        ...data,
        total: initialTotal
      }
    });
  },

  // Update cost and recalculate totals
  updateCost: (section, key, value) => {
    const costing = get().costing;
    if (!costing[section]) return;

    const updatedSection = { ...costing[section], [key]: value };

    // Recompute section Total
    updatedSection.Total = Object.entries(updatedSection)
      .filter(([k]) => k !== 'Total')
      .reduce((sum, [, v]) => sum + (Number(v) || 0), 0);

    // Calculate new total across all sections
    const newCosting = {
      ...costing,
      [section]: updatedSection
    };

    // Update the total property
    newCosting.total = Object.entries(newCosting)
      .filter(([key, value]) => key !== 'total' && typeof value === 'object')
      .reduce((sum, [, section]) => sum + (section.Total || 0), 0);

    set({ costing: newCosting });
  },

  // helper to read a section's Total
  getSectionTotal: (section) => get().costing[section]?.Total || 0,
}));
