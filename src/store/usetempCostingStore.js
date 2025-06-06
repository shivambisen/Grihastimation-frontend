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
    const currentCosting = get().costing;
    const sum_D = currentCosting.total || data.total;

    // Calculate distribution based on percentages
    const Distribution = {
      Foundation_plinth: Math.round(sum_D * 0.18),
      BrickWork: Math.round(sum_D * 0.23),
      RCC: Math.round(sum_D * 0.065),
      Roofing: Math.round(sum_D * 0.21),
      Door_Window: Math.round(sum_D * 0.19),
      Flooring: Math.round(sum_D * 0.055),
      Plastering: Math.round(sum_D * 0.07),
      Total: Math.round(sum_D) // Add total to match the structure
    };

    // Set the new state with calculated distribution
    set({ 
      costing: {
        ...data,
        Distribution,
        total: sum_D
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
    const newTotal = Object.entries(newCosting)
      .filter(([key, value]) => key !== 'total' && key !== 'Distribution' && typeof value === 'object')
      .reduce((sum, [, section]) => sum + (section.Total || 0), 0);

    // Recalculate Distribution based on new total
    const Distribution = {
      Foundation_plinth: Math.round(newTotal * 0.18),
      BrickWork: Math.round(newTotal * 0.23),
      RCC: Math.round(newTotal * 0.065),
      Roofing: Math.round(newTotal * 0.21),
      Door_Window: Math.round(newTotal * 0.19),
      Flooring: Math.round(newTotal * 0.055),
      Plastering: Math.round(newTotal * 0.07),
      Total: Math.round(newTotal)
    };

    // Set the new state with updated distribution
    set({ 
      costing: {
        ...newCosting,
        Distribution,
        total: newTotal
      }
    });
  },

  // helper to read a section's Total
  getSectionTotal: (section) => get().costing[section]?.Total || 0,
}));
