import { FILAMENT_COLORS } from '../data/constants.js';

export function getAvailableMaterials(product) {
  if (Array.isArray(product?.allowedMaterials) && product.allowedMaterials.length > 0) {
    return product.allowedMaterials;
  }
  return [product?.material || 'PLA'];
}

export function getAvailableColors(product, material) {
  const configured = product?.selectedColorsByMaterial?.[material];
  if (Array.isArray(configured) && configured.length > 0) {
    return [...configured].sort();
  }
  const fallback = FILAMENT_COLORS[material] || ['BLACK', 'WHITE'];
  return [...fallback].sort();
}

export function getCategoryLabel(category) {
  return category === 'Mechanical Parts' ? 'Catalogue Parts' : category;
}
