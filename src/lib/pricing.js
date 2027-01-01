import {
  DEFAULT_PRICING_CONFIG,
  MATERIAL_DENSITY,
} from '../data/constants.js';

export const EMPTY_QUOTE = {
  weightGrams: 0,
  printHours: '0.0',
  pricePerGram: '0.00',
  unitPrice: 0,
  totalPrice: 0,
};

export function interpolateInfillTimeMultiplier(infillPct, table) {
  const source =
    table && Object.keys(table).length > 0
      ? table
      : DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent;
  const clampedPct = Math.max(0, Math.min(100, Number(infillPct) || 0));
  const keys = Object.keys(source).map(Number).sort((a, b) => a - b);

  if (keys.length === 0) return 1.0;

  if (clampedPct <= keys[0]) {
    return Number(source[keys[0]]) || 1;
  }
  if (clampedPct >= keys[keys.length - 1]) {
    return Number(source[keys[keys.length - 1]]) || 1;
  }

  for (let i = 0; i < keys.length - 1; i++) {
    const k0 = keys[i];
    const k1 = keys[i + 1];
    if (clampedPct >= k0 && clampedPct <= k1) {
      const t = (clampedPct - k0) / (k1 - k0);
      const v0 = Number(source[k0]) || 1;
      const v1 = Number(source[k1]) || 1;
      return v0 + t * (v1 - v0);
    }
  }

  return 1.0;
}

export function calculateStlEstimate({
  volumeCm3,
  material,
  infill,
  quantity,
  pricingConfig,
}) {
  const volume = Number(volumeCm3) || 0;
  if (!volume) return { ...EMPTY_QUOTE };

  const config = pricingConfig || DEFAULT_PRICING_CONFIG;
  const materialCostPerKg = Number(config.materials?.[material]) || 1200;
  const shippingPerKg = Number(config.shippingPerKg) || 0;
  const electricityPerHour = Number(config.electricityPerHour) || 0;
  const gramsPerHour =
    Number(config.printSpeedByMaterial?.[material]) ||
    Number(config.gramsPerHour) ||
    15;
  const wastageMultiplier =
    1 + Math.max(0, Number(config.wastagePercent) || 0) / 100;
  const profitMultiplier =
    1 + Math.max(0, Number(config.profitMarginPercent) || 0) / 100;
  const infillPct = Math.max(0, Math.min(100, Number(infill) || 0));
  const infillTimeMultiplier = interpolateInfillTimeMultiplier(
    infillPct,
    config.infillTimeFactorByPercent
  );

  const density = MATERIAL_DENSITY[material] || 1.25;
  const infillFactor = 0.25 + (infillPct / 100) * 0.75;
  const weightGrams = Math.max(5, volume * density * infillFactor);
  const printHours = (weightGrams / gramsPerHour) * infillTimeMultiplier;

  const filamentCostPerGram = (materialCostPerKg + shippingPerKg) / 1000;
  const electricityCostPerGram = (electricityPerHour / gramsPerHour) * infillTimeMultiplier;
  const baseCostPerGram = filamentCostPerGram + electricityCostPerGram;
  const finalPricePerGram = baseCostPerGram * wastageMultiplier * profitMultiplier;

  const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
  const unitPrice = Math.max(150, Math.round(weightGrams * finalPricePerGram));
  const totalPrice = unitPrice * safeQuantity;

  return {
    weightGrams: Math.round(weightGrams),
    printHours: printHours.toFixed(1),
    pricePerGram: finalPricePerGram.toFixed(2),
    unitPrice,
    totalPrice,
  };
}
