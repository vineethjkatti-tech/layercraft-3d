import { describe, expect, it } from 'vitest';
import { DEFAULT_PRICING_CONFIG } from '../data/constants.js';
import { calculateStlEstimate, interpolateInfillTimeMultiplier } from './pricing.js';

describe('interpolateInfillTimeMultiplier', () => {
  const table = DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent;

  it('returns the exact endpoint values', () => {
    expect(interpolateInfillTimeMultiplier(0, table)).toBe(0.75);
    expect(interpolateInfillTimeMultiplier(15, table)).toBe(1);
    expect(interpolateInfillTimeMultiplier(100, table)).toBe(2);
  });

  it('interpolates linearly between configured points', () => {
    expect(interpolateInfillTimeMultiplier(20, table)).toBeCloseTo(1.075, 6);
    expect(interpolateInfillTimeMultiplier(37.5, table)).toBeCloseTo(1.3, 6);
  });

  it('clamps values outside the table range', () => {
    expect(interpolateInfillTimeMultiplier(-10, table)).toBe(0.75);
    expect(interpolateInfillTimeMultiplier(250, table)).toBe(2);
  });
});

describe('calculateStlEstimate', () => {
  it('returns an empty quote when no volume is available', () => {
    const quote = calculateStlEstimate({
      volumeCm3: 0,
      material: 'PLA',
      infill: 15,
      quantity: 1,
      pricingConfig: DEFAULT_PRICING_CONFIG,
    });

    expect(quote).toEqual({
      weightGrams: 0,
      printHours: '0.0',
      pricePerGram: '0.00',
      unitPrice: 0,
      totalPrice: 0,
    });
  });

  it('computes weight, print time and price for the default PLA configuration', () => {
    const quote = calculateStlEstimate({
      volumeCm3: 100,
      material: 'PLA',
      infill: 15,
      quantity: 2,
      pricingConfig: DEFAULT_PRICING_CONFIG,
    });

    expect(quote.weightGrams).toBe(45);
    expect(quote.printHours).toBe('2.5');
    expect(quote.pricePerGram).toBe('3.88');
    expect(quote.unitPrice).toBe(174);
    expect(quote.totalPrice).toBe(348);
  });

  it('applies the minimum unit price of 150', () => {
    const quote = calculateStlEstimate({
      volumeCm3: 1,
      material: 'PLA',
      infill: 15,
      quantity: 1,
      pricingConfig: DEFAULT_PRICING_CONFIG,
    });

    expect(quote.unitPrice).toBe(150);
  });

  it('clamps quantity to at least one and rounds fractional quantities down', () => {
    const base = {
      volumeCm3: 100,
      material: 'PLA',
      infill: 15,
      pricingConfig: DEFAULT_PRICING_CONFIG,
    };

    expect(calculateStlEstimate({ ...base, quantity: 0 }).totalPrice).toBe(174);
    expect(calculateStlEstimate({ ...base, quantity: -3 }).totalPrice).toBe(174);
    expect(calculateStlEstimate({ ...base, quantity: 2.9 }).totalPrice).toBe(348);
  });
});
