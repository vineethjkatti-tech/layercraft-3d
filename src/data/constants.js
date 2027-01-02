export const MATERIAL_DENSITY = {
  PLA: 1.24,
  TPU: 1.21,
  PETG: 1.27,
  ABS: 1.04,
  ASA: 1.07,
};

export const FILAMENT_COLORS = {
  PLA: [
    'ARMY GREEN',
    'BLACK',
    'GREEN',
    'IVORY',
    'LIGHT BLUE',
    'PURPLE',
    'RED',
    'ROYAL BLUE',
    'SKIN',
    'WHITE',
    'YELLOW',
  ],
  PETG: ['BLACK', 'WHITE'],
  ABS: ['BLACK', 'WHITE'],
  ASA: ['BLACK', 'WHITE'],
  TPU: ['BLACK', 'WHITE'],
};

export const COLOR_SWATCH_MAP = {
  'ARMY GREEN': '#4b5320',
  BLACK: '#0f172a',
  GREEN: '#16a34a',
  IVORY: '#fffff0',
  'LIGHT BLUE': '#38bdf8',
  PURPLE: '#9333ea',
  RED: '#ef4444',
  'ROYAL BLUE': '#2563eb',
  SKIN: '#e5b89b',
  WHITE: '#f8fafc',
  YELLOW: '#facc15',
};

export const DEFAULT_PRICING_CONFIG = {
  shippingPerKg: 100,
  electricityPerHour: 5,
  gramsPerHour: 15,
  wastagePercent: 25,
  profitMarginPercent: 125,
  materials: {
    PLA: 1000,
    TPU: 1300,
    PETG: 1400,
    ABS: 1500,
    ASA: 1500,
  },
  printSpeedByMaterial: {
    PLA: 18,
    TPU: 8,
    PETG: 15,
    ABS: 14,
    ASA: 14,
  },
  infillTimeFactorByPercent: {
    0: 0.75,
    15: 1.0,
    25: 1.15,
    50: 1.45,
    75: 1.75,
    100: 2.0,
  },
};

export const SAMPLE_PRODUCTS = [
  {
    id: 'p1',
    name: 'Precision Planetary Gearbox',
    category: 'Mechanical Parts',
    price: 899,
    material: 'PETG',
    stock: 'In Stock',
    leadTime: '48h Dispatch',
    description:
      'High-torque 3D printed planetary gearbox designed for NEMA-17 motors and robotics prototypes.',
  },
  {
    id: 'p2',
    name: 'Snap-Fit Electronics Enclosure',
    category: 'Enclosures',
    price: 499,
    material: 'ABS',
    stock: 'In Stock',
    leadTime: '48h Dispatch',
    description:
      'Durable, heat-resistant enclosure with integrated ventilation slots and standoffs for custom PCBs.',
  },
  {
    id: 'p3',
    name: 'Flexible Drone Landing Skids',
    category: 'Gadgets',
    price: 349,
    material: 'TPU',
    stock: 'In Stock',
    leadTime: '72h Dispatch',
    description:
      'Shock-absorbing 95A TPU landing skids that protect frames during rough landings.',
  },
  {
    id: 'p4',
    name: 'Minimalist Geometric Planter',
    category: 'Home Decor',
    price: 599,
    material: 'PLA',
    stock: 'In Stock',
    leadTime: '48h Dispatch',
    description:
      'Modern faceted planter with hidden drainage tray, printed in matte PLA filament.',
  },
];

export const CATEGORIES = ['All', 'Mechanical Parts', 'Enclosures', 'Gadgets', 'Home Decor', 'Engineering'];
export const MATERIALS_FILTER = ['All', 'PLA', 'TPU', 'PETG', 'ABS', 'ASA'];

export const MATERIALS = ['PLA', 'TPU', 'PETG', 'ABS', 'ASA'];

export const LAYER_RESOLUTIONS = ['0.1 mm', '0.2 mm', '0.3 mm'];

export const THEMES = [
  {
    id: 'cyan',
    label: 'Cyan Dark',
    swatch: 'from-cyan-400 via-teal-500 to-amber-400',
    isDark: true,
    bg: 'bg-slate-950 text-slate-100',
    header: 'bg-slate-950/90 border-slate-800',
    nav: 'bg-slate-900/90 border-slate-800',
    surface: 'bg-slate-900/80 border-slate-800',
  },
  {
    id: 'light',
    label: 'Light Slate',
    swatch: 'from-slate-100 via-sky-200 to-slate-400',
    isDark: false,
    bg: 'bg-slate-50 text-slate-900',
    header: 'bg-white/90 border-slate-200',
    nav: 'bg-slate-100/90 border-slate-200',
    surface: 'bg-white border-slate-200 shadow-sm',
  },
  {
    id: 'amber',
    label: 'Warm Dark',
    swatch: 'from-amber-400 via-amber-600 to-stone-800',
    isDark: true,
    bg: 'bg-stone-950 text-stone-100',
    header: 'bg-stone-950/90 border-stone-800',
    nav: 'bg-stone-900/90 border-stone-800',
    surface: 'bg-stone-900/80 border-stone-800',
  },
  {
    id: 'indigo',
    label: 'Royal Indigo',
    swatch: 'from-indigo-400 via-blue-600 to-indigo-950',
    isDark: true,
    bg: 'bg-[#0b1026] text-slate-100',
    header: 'bg-[#0b1026]/90 border-indigo-900/60',
    nav: 'bg-[#101736]/90 border-indigo-900/60',
    surface: 'bg-[#101736]/80 border-indigo-900/60',
  },
  {
    id: 'lavender',
    label: 'Lavender Dawn',
    swatch: 'from-lavender via-lavender-grey to-ocean-mist',
    isDark: false,
    bg: 'bg-lavender text-slate-900',
    header: 'bg-lavender/90 border-lavender-grey',
    nav: 'bg-lavender/80 border-lavender-grey',
    surface: 'bg-lavender/70 border-lavender-grey',
  },
];
