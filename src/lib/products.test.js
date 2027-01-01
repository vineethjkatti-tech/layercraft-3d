import { describe, expect, it } from 'vitest';
import { getAvailableColors, getAvailableMaterials, getCategoryLabel } from './products.js';

describe('product helpers', () => {
  it('prefers configured colours for a material', () => {
    const product = {
      material: 'PETG',
      selectedColorsByMaterial: { PETG: ['WHITE', 'BLACK'] },
    };
    expect(getAvailableColors(product, 'PETG')).toEqual(['BLACK', 'WHITE']);
  });

  it('falls back to filament colours when none are configured', () => {
    expect(getAvailableColors({}, 'PLA')).toContain('RED');
    expect(getAvailableColors({}, 'UNKNOWN')).toEqual(['BLACK', 'WHITE']);
  });

  it('returns allowed materials with a safe fallback', () => {
    expect(getAvailableMaterials({ allowedMaterials: ['PLA', 'PETG'] })).toEqual(['PLA', 'PETG']);
    expect(getAvailableMaterials({ material: 'ABS' })).toEqual(['ABS']);
    expect(getAvailableMaterials({})).toEqual(['PLA']);
  });

  it('maps Mechanical Parts to Catalogue Parts label', () => {
    expect(getCategoryLabel('Mechanical Parts')).toBe('Catalogue Parts');
    expect(getCategoryLabel('Gadgets')).toBe('Gadgets');
  });
});
