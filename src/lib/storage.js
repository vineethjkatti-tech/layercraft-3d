import {
  DEFAULT_PRICING_CONFIG,
  FILAMENT_COLORS,
  MATERIALS,
  SAMPLE_PRODUCTS,
} from '../data/constants.js';

export const PRODUCTS_STORAGE_KEY = 'layercraft_products';
export const PRICING_STORAGE_KEY = 'layercraft_pricing_config';
export const USERS_STORAGE_KEY = 'layercraft_users';

function toNonNegativeNumber(value, fallback) {
  if (value === null || value === undefined || value === '') return fallback;
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return fallback;
  return number;
}

function toStringArray(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
}

export function normalizeProduct(raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const allowedMaterials =
    Array.isArray(source.allowedMaterials) && source.allowedMaterials.length > 0
      ? source.allowedMaterials.filter((m) => MATERIALS.includes(m))
      : [];
  const primaryMaterial =
    source.material && MATERIALS.includes(source.material)
      ? source.material
      : allowedMaterials[0] || 'PLA';
  const materials = allowedMaterials.length > 0 ? allowedMaterials : [primaryMaterial];

  const openingStockRaw = source.openingStock;
  const openingStock = Number.isFinite(Number(openingStockRaw))
    ? Math.max(0, Math.floor(Number(openingStockRaw)))
    : 30;

  const selectedColorsByMaterial = {};
  if (source.selectedColorsByMaterial && typeof source.selectedColorsByMaterial === 'object') {
    for (const material of MATERIALS) {
      const colors = toStringArray(source.selectedColorsByMaterial[material]);
      if (colors.length > 0) selectedColorsByMaterial[material] = colors;
    }
  }
  const allowedColors = toStringArray(source.allowedColors);
  if (allowedColors.length > 0 && !selectedColorsByMaterial[primaryMaterial]?.length) {
    selectedColorsByMaterial[primaryMaterial] = allowedColors;
  }
  for (const material of materials) {
    if (!selectedColorsByMaterial[material]) {
      selectedColorsByMaterial[material] = [...(FILAMENT_COLORS[material] || ['BLACK', 'WHITE'])];
    }
  }

  const materialPriceAdjustments = {};
  for (const material of materials) {
    materialPriceAdjustments[material] = Number.isFinite(
      Number(source.materialPriceAdjustments?.[material])
    )
      ? Number(source.materialPriceAdjustments[material])
      : 0;
  }

  const photos = toStringArray(source.photos);
  const youtubeLinks = toStringArray(source.youtubeLinks);
  const videos = Array.isArray(source.videos)
    ? source.videos.filter((item) => typeof item === 'string' || (item && typeof item === 'object' && item.dataUrl))
    : [];

  return {
    id: typeof source.id === 'string' && source.id ? source.id : `p-${Date.now()}`,
    name: typeof source.name === 'string' && source.name.trim() ? source.name : 'Unnamed Product',
    category:
      typeof source.category === 'string' && source.category ? source.category : 'Mechanical Parts',
    price: toNonNegativeNumber(source.price ?? source.basePrice, 0),
    material: primaryMaterial,
    stock:
      typeof source.stock === 'string' && source.stock
        ? source.stock
        : openingStock > 0
          ? 'In Stock'
          : 'Out of Stock',
    leadTime: typeof source.leadTime === 'string' ? source.leadTime : '48h Dispatch',
    description: typeof source.description === 'string' ? source.description : '',
    dimensions: typeof source.dimensions === 'string' ? source.dimensions : '54 × 48 × 38 mm',
    openingStock,
    photos,
    videos,
    youtubeLinks,
    allowedMaterials: materials,
    materialPriceAdjustments,
    selectedColorsByMaterial,
    allowedColors: selectedColorsByMaterial[primaryMaterial] || [],
  };
}

export function createInitialProducts() {
  return SAMPLE_PRODUCTS.map((product) =>
    normalizeProduct({
      ...product,
      openingStock: 30,
      dimensions: '54 × 48 × 38 mm',
      photos: [],
      videos: [],
      youtubeLinks: [],
      allowedMaterials: [product.material || 'PLA'],
      materialPriceAdjustments: { [product.material || 'PLA']: 0 },
      selectedColorsByMaterial: {
        [product.material || 'PLA']: [...(FILAMENT_COLORS[product.material || 'PLA'] || ['BLACK', 'WHITE'])],
      },
    })
  );
}

function normalizeNumericMap(source, defaults, allowZero = true) {
  const result = {};
  for (const key of Object.keys(defaults)) {
    const value = source?.[key];
    const number = Number(value);
    const valid =
      value !== null &&
      value !== undefined &&
      value !== '' &&
      Number.isFinite(number) &&
      (allowZero ? number >= 0 : number > 0);
    result[key] = valid ? number : defaults[key];
  }
  return result;
}

export function normalizePricingConfig(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      ...DEFAULT_PRICING_CONFIG,
      materials: { ...DEFAULT_PRICING_CONFIG.materials },
      printSpeedByMaterial: { ...DEFAULT_PRICING_CONFIG.printSpeedByMaterial },
      infillTimeFactorByPercent: { ...DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent },
    };
  }

  const infillSource =
    raw.infillTimeFactorByPercent && typeof raw.infillTimeFactorByPercent === 'object'
      ? raw.infillTimeFactorByPercent
      : {};
  const infillTimeFactorByPercent = {};
  for (const [key, fallbackValue] of Object.entries(
    DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent
  )) {
    const candidates = [infillSource[key], infillSource[Number(key)]].filter(
      (value) => value !== undefined
    );
    let chosen = fallbackValue;
    for (const candidate of candidates) {
      const number = Number(candidate);
      if (Number.isFinite(number) && number > 0) {
        chosen = number;
        break;
      }
    }
    infillTimeFactorByPercent[key] = chosen;
  }

  return {
    shippingPerKg: toNonNegativeNumber(raw.shippingPerKg, DEFAULT_PRICING_CONFIG.shippingPerKg),
    electricityPerHour: toNonNegativeNumber(
      raw.electricityPerHour,
      DEFAULT_PRICING_CONFIG.electricityPerHour
    ),
    gramsPerHour: toNonNegativeNumber(
      raw.gramsPerHour,
      DEFAULT_PRICING_CONFIG.gramsPerHour
    ) || DEFAULT_PRICING_CONFIG.gramsPerHour,
    wastagePercent: toNonNegativeNumber(
      raw.wastagePercent,
      DEFAULT_PRICING_CONFIG.wastagePercent
    ),
    profitMarginPercent: toNonNegativeNumber(
      raw.profitMarginPercent,
      DEFAULT_PRICING_CONFIG.profitMarginPercent
    ),
    materials: normalizeNumericMap(
      raw.materials,
      DEFAULT_PRICING_CONFIG.materials
    ),
    printSpeedByMaterial: normalizeNumericMap(
      raw.printSpeedByMaterial,
      DEFAULT_PRICING_CONFIG.printSpeedByMaterial,
      false
    ),
    infillTimeFactorByPercent,
  };
}

export function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(normalizeProduct);
      }
    }
  } catch (error) {
    console.error('Failed to load products', error);
  }
  return createInitialProducts();
}

export function saveProducts(products) {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Failed to save products', error);
  }
}

export function loadPricingConfig() {
  try {
    const saved = localStorage.getItem(PRICING_STORAGE_KEY);
    if (saved) return normalizePricingConfig(JSON.parse(saved));
  } catch (error) {
    console.error('Failed to load pricing config', error);
  }
  return normalizePricingConfig(null);
}

export function savePricingConfig(config) {
  try {
    localStorage.setItem(PRICING_STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Failed to save pricing config', error);
  }
}

export function loadUsers() {
  try {
    const saved = localStorage.getItem(USERS_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load users', error);
    return [];
  }
}

export function saveUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Failed to save users', error);
  }
}
