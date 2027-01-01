import { describe, expect, it } from 'vitest';
import { DEFAULT_PRICING_CONFIG } from '../data/constants.js';
import {
  createInitialProducts,
  normalizePricingConfig,
  normalizeProduct,
} from './storage.js';

describe('normalizeProduct', () => {
  it('migrates legacy colour and pricing fields to a canonical product', () => {
    const product = normalizeProduct({
      id: 'legacy-1',
      name: 'Legacy Planter',
      category: 'Home Decor',
      price: '599',
      material: 'PLA',
      stock: 'In Stock',
      allowedColors: ['RED', 'WHITE'],
    });

    expect(product.price).toBe(599);
    expect(product.allowedMaterials).toEqual(['PLA']);
    expect(product.materialPriceAdjustments).toEqual({ PLA: 0 });
    expect(product.selectedColorsByMaterial).toEqual({ PLA: ['RED', 'WHITE'] });
    expect(product.allowedColors).toEqual(['RED', 'WHITE']);
    expect(product.photos).toEqual([]);
    expect(product.videos).toEqual([]);
    expect(product.youtubeLinks).toEqual([]);
  });

  it('preserves zero opening stock', () => {
    const product = normalizeProduct({
      id: 'zero',
      name: 'Out of stock item',
      price: 100,
      material: 'PETG',
      openingStock: 0,
    });

    expect(product.openingStock).toBe(0);
    expect(product.stock).toBe('Out of Stock');
  });

  it('fills safe defaults for malformed input', () => {
    const product = normalizeProduct(null);

    expect(product.id).toBeTruthy();
    expect(product.name).toBe('Unnamed Product');
    expect(product.allowedMaterials).toEqual(['PLA']);
    expect(product.price).toBe(0);
    expect(Array.isArray(product.photos)).toBe(true);
  });
});

describe('createInitialProducts', () => {
  it('creates four complete sample products', () => {
    const products = createInitialProducts();

    expect(products).toHaveLength(4);
    products.forEach((product) => {
      expect(product.openingStock).toBe(30);
      expect(product.dimensions).toBe('54 × 48 × 38 mm');
      expect(product.photos).toEqual([]);
      expect(product.videos).toEqual([]);
      expect(product.youtubeLinks).toEqual([]);
      expect(product.allowedMaterials.length).toBeGreaterThan(0);
      expect(product.allowedColors.length).toBeGreaterThan(0);
      expect(product.selectedColorsByMaterial[product.material]).toEqual(
        product.allowedColors
      );
    });
  });
});

describe('normalizePricingConfig', () => {
  it('merges partial nested configuration with defaults', () => {
    const config = normalizePricingConfig({
      shippingPerKg: 200,
      materials: { PLA: 1200 },
      printSpeedByMaterial: { PLA: 20 },
      infillTimeFactorByPercent: { 50: 1.5 },
    });

    expect(config.shippingPerKg).toBe(200);
    expect(config.materials.PLA).toBe(1200);
    expect(config.materials.PETG).toBe(DEFAULT_PRICING_CONFIG.materials.PETG);
    expect(config.printSpeedByMaterial.PLA).toBe(20);
    expect(config.printSpeedByMaterial.TPU).toBe(
      DEFAULT_PRICING_CONFIG.printSpeedByMaterial.TPU
    );
    expect(config.infillTimeFactorByPercent[50]).toBe(1.5);
    expect(config.infillTimeFactorByPercent[15]).toBe(1);
  });

  it('rejects negative or non-numeric values', () => {
    const config = normalizePricingConfig({
      shippingPerKg: -50,
      electricityPerHour: 'abc',
      wastagePercent: -2,
      profitMarginPercent: null,
      materials: { PLA: -5 },
    });

    expect(config.shippingPerKg).toBe(DEFAULT_PRICING_CONFIG.shippingPerKg);
    expect(config.electricityPerHour).toBe(
      DEFAULT_PRICING_CONFIG.electricityPerHour
    );
    expect(config.wastagePercent).toBe(DEFAULT_PRICING_CONFIG.wastagePercent);
    expect(config.profitMarginPercent).toBe(
      DEFAULT_PRICING_CONFIG.profitMarginPercent
    );
    expect(config.materials.PLA).toBe(DEFAULT_PRICING_CONFIG.materials.PLA);
  });

  it('falls back to defaults for invalid input', () => {
    expect(normalizePricingConfig(null)).toEqual(DEFAULT_PRICING_CONFIG);
    expect(normalizePricingConfig('nonsense')).toEqual(DEFAULT_PRICING_CONFIG);
  });
});
