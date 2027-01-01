```react
import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShoppingCart,
  Settings,
  Package,
  Upload,
  RotateCcw,
  ChevronRight,
  Home,
  Info,
  Mail,
  CheckCircle2,
  Sliders,
  Search,
  User,
  Layers,
  Box,
  Clock,
  Truck,
  Shield,
  ArrowLeft,
} from 'lucide-react';

const MATERIAL_DENSITY = {
  PLA: 1.24,
  TPU: 1.21,
  PETG: 1.27,
  ABS: 1.04,
  ASA: 1.07,
};

const FILAMENT_COLORS = {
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

const COLOR_SWATCH_MAP = {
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

const DEFAULT_PRICING_CONFIG = {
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

const SAMPLE_PRODUCTS = [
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

const CATEGORIES = ['All', 'Mechanical Parts', 'Enclosures', 'Gadgets', 'Home Decor', 'Engineering'];
const MATERIALS_FILTER = ['All', 'PLA', 'TPU', 'PETG', 'ABS', 'ASA'];

const THEMES = [
  { id: 'cyan', label: 'Cyan Dark', swatch: 'from-cyan-400 via-teal-500 to-amber-400', isDark: true, bg: 'bg-slate-950 text-slate-100', header: 'bg-slate-950/90 border-slate-800', nav: 'bg-slate-900/90 border-slate-800', surface: 'bg-slate-900/80 border-slate-800' },
  { id: 'light', label: 'Light Slate', swatch: 'from-slate-100 via-sky-200 to-slate-400', isDark: false, bg: 'bg-slate-50 text-slate-900', header: 'bg-white/90 border-slate-200', nav: 'bg-slate-100/90 border-slate-200', surface: 'bg-white border-slate-200 shadow-sm' },
  { id: 'amber', label: 'Warm Dark', swatch: 'from-amber-400 via-amber-600 to-stone-800', isDark: true, bg: 'bg-stone-950 text-stone-100', header: 'bg-stone-950/90 border-stone-800', nav: 'bg-stone-900/90 border-stone-800', surface: 'bg-stone-900/80 border-stone-800' },
  { id: 'indigo', label: 'Royal Indigo', swatch: 'from-indigo-400 via-blue-600 to-indigo-950', isDark: true, bg: 'bg-[#0b1026] text-slate-100', header: 'bg-[#0b1026]/90 border-indigo-900/60', nav: 'bg-[#101736]/90 border-indigo-900/60', surface: 'bg-[#101736]/80 border-indigo-900/60' },
];

export default function App() {
  const [themeId, setThemeId] = useState('cyan');
  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const isDark = activeTheme.isDark;
  const [activeView, setActiveView] = useState('catalogue'); // 'about' | 'catalogue' | 'custom' | 'contact' | 'login' | 'admin'
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [currentUser, setCurrentUser] = useState(null);
  const [profileForm, setProfileForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    altEmail: '',
    phone: '',
    altPhone: '',
  });
  const [shippingAddresses, setShippingAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    label: 'Home',
    fullName: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [showAddAddress, setShowAddAddress] = useState(false);

  // Stateful product catalogue persisted in localStorage
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('layercraft_products');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return SAMPLE_PRODUCTS.map((p) => ({
      ...p,
      openingStock: 30,
      dimensions: '54 × 48 × 38 mm',
      photos: [],
      videos: [],
      youtubeLinks: [],
      allowedMaterials: [p.material || 'PLA'],
      materialPriceAdjustments: { [p.material || 'PLA']: 0 },
      allowedColors: FILAMENT_COLORS[p.material || 'PLA'] || ['BLACK', 'WHITE'],
    }));
  });

  useEffect(() => {
    try {
      localStorage.setItem('layercraft_products', JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products', e);
    }
  }, [products]);

  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'Mechanical Parts',
    basePrice: '',
    openingStock: '',
    leadTime: '48h Dispatch',
    dimensions: '60 × 45 × 30 mm',
    description: '',
    photos: [],
    videos: [],
    youtubeLinksText: '',
    selectedMaterials: ['PLA'],
    materialPriceAdj: { PLA: 0, TPU: 0, PETG: 0, ABS: 0, ASA: 0 },
    selectedColorsByMaterial: {
      PLA: [...(FILAMENT_COLORS.PLA || [])],
      PETG: [...(FILAMENT_COLORS.PETG || [])],
      ABS: [...(FILAMENT_COLORS.ABS || [])],
      ASA: [...(FILAMENT_COLORS.ASA || [])],
      TPU: [...(FILAMENT_COLORS.TPU || [])],
    },
  });

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  };
  const [captchaCode, setCaptchaCode] = useState(() => generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState('');

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput('');
    setCaptchaError('');
  };
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQty, setDetailQty] = useState(1);
  const [detailMaterial, setDetailMaterial] = useState('PLA');
  const [detailColor, setDetailColor] = useState('BLACK');
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState('');
  const [uploadError, setUploadError] = useState('');

  const [pricingConfig, setPricingConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('layercraft_pricing_config');
      if (!saved) return DEFAULT_PRICING_CONFIG;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_PRICING_CONFIG,
        ...parsed,
        materials: { ...DEFAULT_PRICING_CONFIG.materials, ...(parsed.materials || {}) },
        printSpeedByMaterial: {
          ...DEFAULT_PRICING_CONFIG.printSpeedByMaterial,
          ...(parsed.printSpeedByMaterial || {}),
        },
        infillTimeFactorByPercent: {
          ...DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent,
          ...(parsed.infillTimeFactorByPercent || {}),
        },
      };
    } catch {
      return DEFAULT_PRICING_CONFIG;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('layercraft_pricing_config', JSON.stringify(pricingConfig));
    } catch (e) {
      console.error('Failed to save pricing config', e);
    }
  }, [pricingConfig]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (selectedProduct) {
      const mat = selectedProduct.material || 'PLA';
      const available = FILAMENT_COLORS[mat] || ['BLACK', 'WHITE'];
      setDetailQty(1);
      setDetailMaterial(mat);
      setDetailColor(available.includes('BLACK') ? 'BLACK' : available[0]);
    }
  }, [activeView, selectedProduct, selectedCategory]);

  const [customStlForm, setCustomStlForm] = useState({
    material: 'PETG',
    color: 'BLACK',
    layerResolution: '0.2 mm',
    volumeCm3: 0,
    infill: 15,
    quantity: 1,
    fileName: '',
  });

  // 3D Viewer interactive rotation & zoom state
  const [viewerState, setViewerState] = useState({
    rotX: -22,
    rotY: 32,
    zoom: 1,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  // Parsed STL mesh state for real 3D canvas rendering & X/Y/Z dimensions
  const [stlMesh, setStlMesh] = useState(null); // { triangles, dims: { x, y, z }, volumeCm3 }
  const stlCanvasRef = useRef(null);

  // Parse Binary or ASCII STL into centered triangles, bounding box (X/Y/Z mm), and volume (cm³)
  const parseSTLBuffer = (buffer) => {
    const view = new DataView(buffer);
    let triangles = [];
    let isBinary = false;

    if (buffer.byteLength >= 84) {
      const triCount = view.getUint32(80, true);
      if (84 + triCount * 50 === buffer.byteLength) {
        isBinary = true;
        for (let i = 0; i < triCount; i++) {
          const offset = 84 + i * 50;
          const v1 = [view.getFloat32(offset + 12, true), view.getFloat32(offset + 16, true), view.getFloat32(offset + 20, true)];
          const v2 = [view.getFloat32(offset + 24, true), view.getFloat32(offset + 28, true), view.getFloat32(offset + 32, true)];
          const v3 = [view.getFloat32(offset + 36, true), view.getFloat32(offset + 40, true), view.getFloat32(offset + 44, true)];
          triangles.push([v1, v2, v3]);
        }
      }
    }

    if (!isBinary) {
      const text = new TextDecoder('utf-8').decode(buffer);
      const vertexRegex = /vertex\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)/g;
      const verts = [];
      let match;
      while ((match = vertexRegex.exec(text)) !== null) {
        verts.push([parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])]);
      }
      for (let i = 0; i + 2 < verts.length; i += 3) {
        triangles.push([verts[i], verts[i + 1], verts[i + 2]]);
      }
    }

    if (triangles.length === 0) return null;

    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    let minZ = Infinity, maxZ = -Infinity;
    let signedVol = 0;

    for (const [v1, v2, v3] of triangles) {
      for (const v of [v1, v2, v3]) {
        if (v[0] < minX) minX = v[0];
        if (v[0] > maxX) maxX = v[0];
        if (v[1] < minY) minY = v[1];
        if (v[1] > maxY) maxY = v[1];
        if (v[2] < minZ) minZ = v[2];
        if (v[2] > maxZ) maxZ = v[2];
      }
      signedVol +=
        (v1[0] * (v2[1] * v3[2] - v2[2] * v3[1]) +
          v2[0] * (v3[1] * v1[2] - v3[2] * v1[1]) +
          v3[0] * (v1[1] * v2[2] - v1[2] * v2[1])) /
        6.0;
    }

    const dx = Math.max(0.1, maxX - minX);
    const dy = Math.max(0.1, maxY - minY);
    const dz = Math.max(0.1, maxZ - minZ);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const cz = (minZ + maxZ) / 2;
    const maxDim = Math.max(dx, dy, dz);

    // Keep high fidelity up to 15,000 triangles so surfaces don't develop holes
    const maxRenderTris = 15000;
    const step = triangles.length > maxRenderTris ? Math.ceil(triangles.length / maxRenderTris) : 1;
    const centered = [];
    for (let i = 0; i < triangles.length; i += step) {
      const tri = triangles[i];
      centered.push(
        tri.map((v) => [(v[0] - cx) / maxDim, (v[1] - cy) / maxDim, (v[2] - cz) / maxDim])
      );
    }

    return {
      triangles: centered,
      dims: {
        x: Number(dx.toFixed(1)),
        y: Number(dy.toFixed(1)),
        z: Number(dz.toFixed(1)),
      },
      volumeCm3: Math.max(1, Math.round((Math.abs(signedVol) / 1000) * 10) / 10),
    };
  };

  // Redraw parsed STL mesh on canvas whenever mesh, rotation, zoom, or theme changes
  useEffect(() => {
    if (!stlMesh || !stlCanvasRef.current) return;
    const canvas = stlCanvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(200, rect.width);
    const h = Math.max(180, rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const radX = (viewerState.rotX * Math.PI) / 180;
    const radY = (viewerState.rotY * Math.PI) / 180;
    const cosX = Math.cos(radX), sinX = Math.sin(radX);
    const cosY = Math.cos(radY), sinY = Math.sin(radY);
    const scale = Math.min(w, h) * 0.65 * viewerState.zoom;
    const halfW = w / 2;
    const halfH = h / 2;

    const project = (v) => {
      // Rotate Y then X
      const x1 = v[0] * cosY + v[2] * sinY;
      const z1 = -v[0] * sinY + v[2] * cosY;
      const y2 = v[1] * cosX - z1 * sinX;
      const z2 = v[1] * sinX + z1 * cosX;
      const persp = 2.6 / (2.6 - z2);
      return [halfW + x1 * scale * persp, halfH - y2 * scale * persp, z2, x1, y2];
    };

    const projected = stlMesh.triangles.map((tri) => {
      const p1 = project(tri[0]);
      const p2 = project(tri[1]);
      const p3 = project(tri[2]);
      const avgZ = (p1[2] + p2[2] + p3[2]) / 3;

      // Compute 3D surface normal using rotated coordinates for solid two-sided shading
      const ux = p2[3] - p1[3], uy = p2[4] - p1[4], uz = p2[2] - p1[2];
      const vx = p3[3] - p1[3], vy = p3[4] - p1[4], vz = p3[2] - p1[2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const dot = Math.abs((nx / nLen) * 0.38 + (ny / nLen) * 0.52 + (nz / nLen) * 0.76);
      const light = Math.max(0.32, Math.min(1, 0.32 + dot * 0.68));

      return { p1, p2, p3, avgZ, light };
    });

    projected.sort((a, b) => a.avgZ - b.avgZ);

    for (const f of projected) {
      const r = Math.round((isDark ? 42 : 30) + f.light * 84);
      const g = Math.round((isDark ? 96 : 90) + f.light * 124);
      const b = Math.round((isDark ? 140 : 142) + f.light * 108);
      const fill = rgb(${r}, ${g}, ${b});

      ctx.beginPath();
      ctx.moveTo(f.p1[0], f.p1[1]);
      ctx.lineTo(f.p2[0], f.p2[1]);
      ctx.lineTo(f.p3[0], f.p3[1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      // Slightly thicker matching stroke seals hairline gaps between adjacent triangles
      ctx.strokeStyle = fill;
      ctx.lineWidth = 0.8;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // Draw X, Y, Z axis gizmo labels
    const axisLabel = (vec, label, color) => {
      const p = project(vec);
      ctx.font = 'bold 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = color;
      ctx.fillText(label, p[0], p[1]);
    };
    axisLabel([0.62, 0, 0], 'X', '#fbbf24');
    axisLabel([0, 0.62, 0], 'Y', '#22d3ee');
    axisLabel([0, 0, 0.62], 'Z', '#34d399');
  }, [stlMesh, viewerState.rotX, viewerState.rotY, viewerState.zoom, isDark]);

  const handleViewerPointerDown = (e) => {
    setViewerState((s) => ({
      ...s,
      dragging: true,
      lastX: e.clientX,
      lastY: e.clientY,
    }));
  };

  const handleViewerPointerMove = (e) => {
    if (!viewerState.dragging) return;
    const dx = e.clientX - viewerState.lastX;
    const dy = e.clientY - viewerState.lastY;
    setViewerState((s) => ({
      ...s,
      rotY: s.rotY + dx * 0.65,
      rotX: Math.max(-85, Math.min(85, s.rotX - dy * 0.65)),
      lastX: e.clientX,
      lastY: e.clientY,
    }));
  };

  const handleViewerPointerUp = () => {
    setViewerState((s) => ({ ...s, dragging: false }));
  };

  const handleViewerWheel = (e) => {
    e.preventDefault();
    setViewerState((s) => ({
      ...s,
      zoom: Math.max(0.55, Math.min(1.8, s.zoom + (e.deltaY < 0 ? 0.1 : -0.1))),
    }));
  };

  const handleStlFileSelect = (file) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    if (!lowerName.endsWith('.stl')) {
      setStlMesh(null);
      setCustomStlForm((f) => ({ ...f, fileName: '', volumeCm3: 0 }));
      setUploadError(
        "we do not accept file types other than .stl to protect customer's parametric model/details"
      );
      return;
    }

    setUploadError('');
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = parseSTLBuffer(ev.target.result);
        if (parsed) {
          setStlMesh(parsed);
          setCustomStlForm((f) => ({
            ...f,
            fileName: file.name,
            volumeCm3: parsed.volumeCm3,
          }));
          setViewerState((s) => ({ ...s, rotX: -22, rotY: 32, zoom: 1 }));
          showToast(Loaded ${file.name} (${parsed.dims.x} × ${parsed.dims.y} × ${parsed.dims.z} mm));
          return;
        }
      } catch (err) {
        setStlMesh(null);
        setCustomStlForm((f) => ({ ...f, fileName: '', volumeCm3: 0 }));
        setUploadError('Could not parse this .stl file. Please ensure it is a valid Binary or ASCII .stl mesh.');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const customStlEstimate = useMemo(() => {
    if (!stlMesh || !customStlForm.volumeCm3) {
      return {
        weightGrams: 0,
        printHours: '0.0',
        pricePerGram: '0.00',
        unitPrice: 0,
        totalPrice: 0,
      };
    }

    const materialCostPerKg = pricingConfig.materials[customStlForm.material] ?? 1200;
    const shippingPerKg = Number(pricingConfig.shippingPerKg) || 0;
    const electricityPerHour = Number(pricingConfig.electricityPerHour) || 0;
    const gramsPerHour =
      Number(pricingConfig.printSpeedByMaterial?.[customStlForm.material]) ||
      Number(pricingConfig.gramsPerHour) ||
      15;
    const wastageMultiplier = 1 + (Number(pricingConfig.wastagePercent) || 0) / 100;
    const profitMultiplier = 1 + (Number(pricingConfig.profitMarginPercent) || 0) / 100;

    // Linearly interpolate the admin-editable infill time multiplier
    const infillTable = pricingConfig.infillTimeFactorByPercent || DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent;
    const infillPct = Math.max(0, Math.min(100, Number(customStlForm.infill) || 0));
    const keys = Object.keys(infillTable).map(Number).sort((a, b) => a - b);
    let infillTimeMultiplier = 1.0;
    if (keys.length > 0) {
      if (infillPct <= keys[0]) {
        infillTimeMultiplier = Number(infillTable[keys[0]]) || 1;
      } else if (infillPct >= keys[keys.length - 1]) {
        infillTimeMultiplier = Number(infillTable[keys[keys.length - 1]]) || 1;
      } else {
        for (let i = 0; i < keys.length - 1; i++) {
          const k0 = keys[i];
          const k1 = keys[i + 1];
          if (infillPct >= k0 && infillPct <= k1) {
            const t = (infillPct - k0) / (k1 - k0);
            const v0 = Number(infillTable[k0]) || 1;
            const v1 = Number(infillTable[k1]) || 1;
            infillTimeMultiplier = v0 + t * (v1 - v0);
            break;
          }
        }
      }
    }

    const density = MATERIAL_DENSITY[customStlForm.material] || 1.25;
    const volumeCm3 = Number(customStlForm.volumeCm3) || 0;
    const infillFactor = 0.25 + (infillPct / 100) * 0.75;
    const weightGrams = Math.max(5, volumeCm3 * density * infillFactor);
    const printHours = (weightGrams / gramsPerHour) * infillTimeMultiplier;

    const filamentCostPerGram = (materialCostPerKg + shippingPerKg) / 1000;
    const electricityCostPerGram = (electricityPerHour / gramsPerHour) * infillTimeMultiplier;
    const baseCostPerGram = filamentCostPerGram + electricityCostPerGram;
    const finalPricePerGram = baseCostPerGram * wastageMultiplier * profitMultiplier;

    const unitPrice = Math.max(150, Math.round(weightGrams * finalPricePerGram));
    const totalPrice = unitPrice * (Number(customStlForm.quantity) || 1);

    return {
      weightGrams: Math.round(weightGrams),
      printHours: printHours.toFixed(1),
      pricePerGram: finalPricePerGram.toFixed(2),
      unitPrice,
      totalPrice,
    };
  }, [customStlForm, pricingConfig, stlMesh]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matList = p.allowedMaterials || [p.material];
      const matchMat = selectedMaterial === 'All' || matList.includes(selectedMaterial) || p.material === selectedMaterial;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.material || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchCat && matchMat && matchQuery;
    });
  }, [products, selectedCategory, selectedMaterial, searchQuery]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
    showToast(Added "${item.name}" to cart);
  };

  const navItems = [
    { id: 'about', label: 'About Us', icon: null },
    { id: 'catalogue', label: 'Catalogue & Ready-to-Ship Parts', icon: Box },
    { id: 'custom', label: 'Custom 3D Printing Service', icon: Upload },
    { id: 'contact', label: 'Contact Us', icon: null },
  ];

  const surface = activeTheme.surface;
  const inputCls = isDark
    ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-400'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500';

  return (
    <div className={min-h-screen flex flex-col transition-colors ${activeTheme.bg}}>
      {/* Top Sticky Header */}
      <header className={sticky top-0 z-40 h-16 border-b backdrop-blur-xl ${activeTheme.header}}>
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-3 sm:gap-5">
          {/* Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveView('catalogue');
              setSelectedCategory('All');
              setSelectedMaterial('All');
              setSearchQuery('');
              setSelectedProduct(null);
            }}
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-teal-400 to-cyan-500 flex items-center justify-center shadow-md">
              <Layers className="w-5 h-5 text-white" />
            </span>
            <span>
              LayerCraft <span className="text-cyan-400">3D</span>
            </span>
          </button>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'catalogue') setActiveView('catalogue');
                setSelectedProduct(null);
              }}
              placeholder="Search gears, enclosures, PLA, PETG, ABS..."
              className={w-full rounded-full border pl-10 pr-4 py-1.5 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}}
            />
          </div>

          {/* Right Controls: Login / Admin / Cart / Theme Swatches */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveView('login');
                setSelectedProduct(null);
              }}
              className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-full border transition ${
                activeView === 'login'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : isDark
                  ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
              title="Customer Login"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentUser ? currentUser.name : 'Login'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView('admin');
                setSelectedProduct(null);
              }}
              className={`hidden sm:flex items-center gap-1.5 text-xs font-medium px-2.5 py-2 rounded-full border transition ${
                activeView === 'admin'
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : isDark
                  ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
              title="Admin Pricing Matrix"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>

            <div className={relative flex items-center justify-center w-9 h-9 rounded-full border text-xs font-semibold ${isDark ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-slate-100'}}>
              <ShoppingCart className="w-4 h-4 text-slate-200" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </div>

            {/* 4-Theme Swatch Switcher */}
            <div className={hidden sm:flex items-center gap-1 p-1 rounded-full border ${isDark ? 'border-slate-700 bg-slate-900/80' : 'border-slate-300 bg-slate-100'}}>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={t.label}
                  onClick={() => setThemeId(t.id)}
                  className={`w-6 h-5 rounded-md bg-gradient-to-br ${t.swatch} transition ${
                    themeId === t.id ? 'ring-2 ring-white scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Frozen Global Navigation Bar */}
      <nav className={sticky top-16 z-30 border-b backdrop-blur-xl ${activeTheme.nav}}>
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 sm:gap-4 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveView(item.id);
                  setSelectedProduct(null);
                }}
                className={`whitespace-nowrap flex items-center gap-2 px-3 py-3 text-xs sm:text-sm font-medium border-b-2 transition ${
                  isActive
                    ? 'border-cyan-400 text-cyan-400 font-semibold'
                    : isDark
                    ? 'border-transparent text-slate-300 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-cyan-500 text-slate-950 font-semibold text-sm px-4 py-2.5 rounded-xl shadow-lg">
            <CheckCircle2 className="w-4 h-4" />
            {toast}
          </div>
        )}

        {/* ABOUT US VIEW */}
        {activeView === 'about' && (
          <section className={rounded-2xl border p-6 sm:p-8 space-y-6 ${surface}}>
            <div className="space-y-2 max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> About LayerCraft 3D
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Precision Additive Manufacturing in Bengaluru
              </h1>
              <p className={text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}}>
                LayerCraft 3D is an engineering-first 3D printing studio based in Rajajinagar, Bengaluru. We produce custom 3D printed parts from your <code className="text-cyan-400 font-semibold">.STL</code> files alongside our curated catalogue of in-house designed mechanical, functional, enclosure, and home decor components.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                <div className="text-cyan-400 font-bold text-sm">±0.1mm Tolerance</div>
                <p className={text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}}>
                  Calibrated industrial FDM printers with strict dimensional inspection before every dispatch.
                </p>
              </div>
              <div className={rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                <div className="text-amber-400 font-bold text-sm">5 Engineering Materials</div>
                <p className={text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}}>
                  PLA, PETG, ABS, ASA &amp; TPU in curated color options for prototypes and end-use parts.
                </p>
              </div>
              <div className={rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                <div className="text-emerald-400 font-bold text-sm">48h – 72h Dispatch</div>
                <p className={text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}}>
                  Fast pan-India shipping directly from our Bengaluru workshop with secure protective packaging.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveView('custom')}
                className="px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
              >
                Order Custom .STL Print
              </button>
              <button
                type="button"
                onClick={() => setActiveView('catalogue')}
                className={`px-5 py-2.5 rounded-xl border text-sm font-semibold transition ${
                  isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-200' : 'border-slate-300 hover:bg-slate-100 text-slate-700'
                }`}
              >
                Browse Catalogue
              </button>
            </div>
          </section>
        )}

        {/* CONTACT US VIEW */}
        {activeView === 'contact' && (
          <section className={rounded-2xl border p-6 sm:p-8 space-y-6 ${surface}}>
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Get In Touch
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Contact LayerCraft 3D
              </h1>
              <p className={text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}}>
                Have questions about a custom .STL print, bulk orders, or material selection? Reach out to our Bengaluru team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={rounded-xl border p-5 space-y-4 text-sm ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Workshop &amp; Support</h3>
                <div className="space-y-3">
                  <div>
                    <div className={text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Email</div>
                    <div className="font-medium">support@layercraft3d.in</div>
                  </div>
                  <div>
                    <div className={text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Phone / WhatsApp</div>
                    <div className="font-medium">+91 98450 00000</div>
                  </div>
                  <div>
                    <div className={text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Location</div>
                    <div className="font-medium">Rajajinagar, Bengaluru, Karnataka, India</div>
                  </div>
                  <div>
                    <div className={text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Working Hours</div>
                    <div className="font-medium">Monday – Saturday, 9:30 AM – 7:00 PM IST</div>
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  e.currentTarget.reset();
                  showToast('Thank you! Your message has been sent.');
                }}
                className={rounded-xl border p-5 space-y-3.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}}
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Send a Message</h3>
                <label className="block">
                  <span className="text-xs font-semibold block mb-1">Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className={w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}}
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold block mb-1">Email or Phone</span>
                  <input
                    type="text"
                    required
                    placeholder="you@example.com or +91 98450 00000"
                    className={w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}}
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold block mb-1">Message</span>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about your part, material, or quantity..."
                    className={w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}}
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </section>
        )}

        {/* CATALOGUE VIEW */}
        {activeView === 'catalogue' && !selectedProduct && (
          <div>
            {selectedCategory !== 'All' && (
              <div className={sticky top-[113px] z-20 mb-5 rounded-xl border px-4 py-2.5 backdrop-blur-xl flex flex-wrap items-center gap-2 text-xs ${isDark ? 'bg-slate-900/90 border-slate-800 text-slate-300' : 'bg-white/90 border-slate-200 text-slate-600'}}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="flex items-center gap-1 hover:text-cyan-400 font-medium"
                >
                  <Home className="w-3.5 h-3.5" /> Home
                </button>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <span className="font-semibold text-cyan-400">
                  {selectedCategory === 'Mechanical Parts' ? 'Catalogue Parts' : selectedCategory}
                </span>
              </div>
            )}

            {/* Hero Banner */}
            {selectedCategory === 'All' && !searchQuery && (
              <section className={rounded-2xl border p-6 sm:p-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${surface}}>
                <div className="max-w-xl">
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-400 mb-2">
                    Precision Additive Manufacturing • Bengaluru
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                    Custom 3D Printing & In-House Engineered Parts
                  </h1>
                  <p className={text-sm mt-3 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}}>
                    We manufacture custom 3D printed parts built precisely to your specifications and CAD files, while also offering a curated catalogue of our own in-house designed mechanical, functional, studio & home decor components ready to ship.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 shrink-0">
                  <div className={rounded-xl border px-4 py-3 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                    <div className="text-lg sm:text-xl font-extrabold text-cyan-400">±0.1mm</div>
                    <div className={text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Tolerance</div>
                  </div>
                  <div className={rounded-xl border px-4 py-3 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                    <div className="text-lg sm:text-xl font-extrabold text-amber-400">48h - 72h</div>
                    <div className={text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Avg Dispatch</div>
                  </div>
                  <div className={rounded-xl border px-4 py-3 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                    <div className="text-lg sm:text-xl font-extrabold text-emerald-400">5</div>
                    <div className={text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}}>Materials</div>
                  </div>
                </div>
              </section>
            )}

            {/* Showing X products + Category & Material Dropdowns */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <p className={text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}}>
                Showing {filteredProducts.length} in-house designed products
              </p>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Filter by Category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className={rounded-lg border px-3 py-1.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by Material"
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className={rounded-lg border px-3 py-1.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}}
                >
                  {MATERIALS_FILTER.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className={rounded-2xl border p-10 text-center ${surface}}>
                <h2 className="text-lg sm:text-xl font-bold mb-2">
                  We Are Not Yet There, we will soon have products coming-in into {selectedCategory} category
                </h2>
                <p className={text-sm mb-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}}>
                  In the meantime, explore our available catalogue or upload your own .STL file for custom printing.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm"
                  >
                    Browse All Products
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('custom')}
                    className={px-4 py-2 rounded-lg border text-sm font-medium ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}}
                  >
                    Custom .STL Service
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={rounded-2xl border p-4 flex flex-col justify-between transition hover:border-cyan-500/60 ${surface}}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className={w-full h-36 rounded-xl mb-3 flex items-center justify-center ${isDark ? 'bg-slate-800/70' : 'bg-slate-100'}}
                      >
                        <Package className="w-12 h-12 text-cyan-400 opacity-80" />
                      </button>
                      <span className="text-[11px] font-medium text-cyan-400">
                        {product.category === 'Mechanical Parts' ? 'Catalogue Parts' : product.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="block text-left font-semibold mt-1 hover:text-cyan-400 transition"
                      >
                        {product.name}
                      </button>
                      <p className={text-xs mt-1 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}}>
                        {product.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-bold text-lg">₹{product.price}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PRODUCT DETAIL VIEW */}
        {activeView === 'catalogue' && selectedProduct && (
          <div className="space-y-6">
            {/* Frozen Breadcrumb & Category Switcher Bar */}
            <div className={sticky top-[113px] z-20 rounded-2xl border p-4 backdrop-blur-xl space-y-3 ${isDark ? 'bg-slate-900/95 border-slate-800 text-slate-300' : 'bg-white/95 border-slate-200 text-slate-600'}}>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(null);
                    setSelectedCategory('All');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold text-xs transition ${
                    isDark
                      ? 'bg-slate-800/80 border-cyan-500/40 text-cyan-400 hover:bg-slate-800'
                      : 'bg-cyan-50 border-cyan-300 text-cyan-700 hover:bg-cyan-100'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Home
                </button>
                <span className="opacity-50">/</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(selectedProduct.category);
                    setSelectedProduct(null);
                  }}
                  className="text-cyan-400 hover:underline font-medium"
                >
                  {selectedProduct.category === 'Mechanical Parts' ? 'Catalogue Parts' : selectedProduct.category}
                </button>
                <span className="opacity-50">/</span>
                <span className={truncate max-w-[200px] sm:max-w-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}}>
                  {selectedProduct.name}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['Enclosures', 'Engineering', 'Gadget', 'Home Decor', 'Household', 'Kids'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedProduct(null);
                    }}
                    className={`px-3 py-1 rounded-lg border text-xs font-medium transition ${
                      isDark
                        ? 'bg-slate-950/60 border-slate-700/80 text-slate-300 hover:border-cyan-400 hover:text-cyan-400'
                        : 'bg-slate-50 border-slate-300 text-slate-700 hover:border-cyan-500 hover:text-cyan-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Product Card */}
            <section className={rounded-2xl border p-5 sm:p-8 ${surface}}>
              <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-8 items-start">
                {/* Media Box (Left Side) */}
                <div className="space-y-3 md:sticky md:top-[225px]">
                  <div className={rounded-2xl border p-6 flex items-center justify-center min-h-[280px] overflow-hidden ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'}}>
                    {selectedProduct.photos && selectedProduct.photos.length > 0 ? (
                      <img
                        src={selectedProduct.photos[0]}
                        alt={selectedProduct.name}
                        className="w-full h-64 object-contain rounded-xl"
                      />
                    ) : (
                      <Package className="w-28 h-28 text-amber-400/90" />
                    )}
                  </div>
                  {(selectedProduct.photos?.length > 1 || selectedProduct.videos?.length > 0 || selectedProduct.youtubeLinks?.length > 0) && (
                    <div className="space-y-2">
                      {selectedProduct.photos?.length > 1 && (
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.photos.slice(1).map((url, idx) => (
                            <img
                              key={idx}
                              src={url}
                              alt={${selectedProduct.name} ${idx + 2}}
                              className={w-16 h-16 object-cover rounded-lg border ${isDark ? 'border-slate-700' : 'border-slate-300'}}
                            />
                          ))}
                        </div>
                      )}
                      {selectedProduct.videos?.length > 0 && (
                    <div className="space-y-2">
                      {selectedProduct.videos.map((vid, idx) => (
                        <video
                          key={idx}
                          src={vid.dataUrl || vid}
                          controls
                          className={w-full max-h-48 rounded-xl border ${isDark ? 'border-slate-700 bg-black' : 'border-slate-300 bg-black'}}
                        />
                      ))}
                    </div>
                  )}
                  {selectedProduct.youtubeLinks?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.youtubeLinks.map((yt, idx) => (
                            <a
                              key={idx}
                              href={yt}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs px-2.5 py-1 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20 font-medium"
                            >
                              Watch YouTube #{idx + 1}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Details Column (Right Side) */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      {selectedProduct.category === 'Mechanical Parts' ? 'Catalogue Parts' : selectedProduct.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                      {(selectedProduct.stock || 'In Stock').toUpperCase()} ({selectedProduct.openingStock ?? 30})
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    {selectedProduct.name}
                  </h2>

                  {(() => {
                    const matAdj = Number(selectedProduct.materialPriceAdjustments?.[detailMaterial] || 0);
                    const effectiveUnitPrice = Number(selectedProduct.price || 0) + matAdj;
                    const availableColors =
                      selectedProduct.selectedColorsByMaterial?.[detailMaterial]?.length > 0
                        ? [...selectedProduct.selectedColorsByMaterial[detailMaterial]].sort()
                        : FILAMENT_COLORS[detailMaterial] || ['BLACK', 'WHITE'];
                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-baseline gap-2.5">
                            <span className="text-3xl font-extrabold">₹{effectiveUnitPrice}</span>
                            <span className={text-sm line-through ${isDark ? 'text-slate-500' : 'text-slate-400'}}>
                              ₹{Math.round(effectiveUnitPrice * 1.25)}
                            </span>
                          </div>
                          <div className={flex items-center gap-1.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}}>
                            <Clock className="w-4 h-4" />
                            Dispatch: {selectedProduct.leadTime || '1–2 business days'}
                          </div>
                        </div>

                        {/* Material Selector */}
                        <div>
                          <div className="text-xs font-semibold mb-2">
                            Material: <span className="text-cyan-400">{detailMaterial}</span>
                            {matAdj !== 0 && (
                              <span className="ml-2 text-amber-400">({matAdj > 0 ? +₹${matAdj} : -₹${Math.abs(matAdj)}})</span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {(selectedProduct.allowedMaterials || [selectedProduct.material || 'PLA']).map((mat) => {
                              const adj = Number(selectedProduct.materialPriceAdjustments?.[mat] || 0);
                              return (
                                <button
                                  key={mat}
                                  type="button"
                                  onClick={() => {
                                    const nextColors =
                                      selectedProduct.selectedColorsByMaterial?.[mat]?.length > 0
                                        ? [...selectedProduct.selectedColorsByMaterial[mat]].sort()
                                        : FILAMENT_COLORS[mat] || ['BLACK', 'WHITE'];
                                    setDetailMaterial(mat);
                                    if (!nextColors.includes(detailColor)) {
                                      setDetailColor(nextColors[0]);
                                    }
                                  }}
                                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition ${
                                    detailMaterial === mat
                                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-400'
                                      : isDark
                                      ? 'border-slate-700 text-slate-300'
                                      : 'border-slate-300 text-slate-700'
                                  }`}
                                >
                                  {mat}
                                  {adj > 0 ? ` (+₹${adj})` : ''}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Color Selector */}
                        <div>
                          <div className="text-xs font-semibold mb-2">
                            Color: <span className="text-amber-400">{detailColor}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            {availableColors.map((colorName) => (
                              <button
                                key={colorName}
                                type="button"
                                title={colorName}
                                onClick={() => setDetailColor(colorName)}
                                style={{ backgroundColor: COLOR_SWATCH_MAP[colorName] || '#94a3b8' }}
                                className={`w-7 h-7 rounded-full border-2 transition ${
                                  detailColor === colorName
                                    ? 'ring-2 ring-cyan-400 border-cyan-400 scale-105'
                                    : 'border-slate-500/60'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Dimensions */}
                        <div className={rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}}>
                          <div className={text-[11px] font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}}>
                            Dimensions
                          </div>
                          <div className="text-sm font-bold">{selectedProduct.dimensions || '54 × 48 × 38 mm'}</div>
                        </div>

                        {/* Quantity Stepper + Gradient Add to Cart */}
                        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
                          <div className={inline-flex items-center rounded-xl border ${isDark ? 'bg-slate-950/80 border-slate-700' : 'bg-white border-slate-300'}}>
                            <button
                              type="button"
                              onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                              className="px-3.5 py-2.5 text-lg font-medium hover:text-cyan-400"
                            >
                              −
                            </button>
                            <span className="px-3 font-bold text-sm">{detailQty}</span>
                            <button
                              type="button"
                              onClick={() => setDetailQty((q) => q + 1)}
                              className="px-3.5 py-2.5 text-lg font-medium hover:text-cyan-400"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                ...selectedProduct,
                                name: ${selectedProduct.name} (${detailMaterial}, ${detailColor} × ${detailQty}),
                                price: effectiveUnitPrice * detailQty,
                              })
                            }
                            className="flex-1 py-3 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
                          >
                            Add to Cart — ₹{effectiveUnitPrice * detailQty}
                          </button>
                        </div>
                      </>
                    );
                  })()}

                  {/* Description & Highlights */}
                  <div className={pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2.5">
                      Description & Highlights
                    </h3>
                    <ul className={space-y-1.5 text-sm list-disc list-inside ${isDark ? 'text-slate-300' : 'text-slate-600'}}>
                      <li>{selectedProduct.description}</li>
                      <li>Printed with industrial-grade {detailMaterial} filament</li>
                      <li>Dimensional tolerance checked before dispatch</li>
                      <li>Ready to ship from our Bengaluru workshop</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Why LayerCraft 3D? */}
            <section className={rounded-2xl border p-6 space-y-5 ${surface}}>
              <h3 className="text-lg font-bold">Why LayerCraft 3D?</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">48h - 72h Dispatch</div>
                    <div className={isDark ? 'text-slate-400' : 'text-slate-500'}>Fast pan-India shipping from Bengaluru</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Quality Checked</div>
                    <div className={isDark ? 'text-slate-400' : 'text-slate-500'}>Every part inspected before packing</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Need a Custom Part?</div>
                    <div className={isDark ? 'text-slate-400' : 'text-slate-500'}>Upload your .STL for an instant quote.</div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveView('custom');
                  setSelectedProduct(null);
                }}
                className="w-full py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 font-semibold text-sm transition"
              >
                Open Custom .STL Service
              </button>
            </section>

            {/* More Products */}
            <section className={rounded-2xl border p-6 space-y-4 ${surface}}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">More Products</h3>
              <div className="space-y-3">
                {products.filter((p) => p.id !== selectedProduct.id).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className={`w-full rounded-xl border p-3.5 flex items-center gap-4 text-left transition hover:border-cyan-400/60 ${
                      isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className={w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}}>
                      <Package className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{item.name}</div>
                      <div className="text-cyan-400 font-bold text-xs mt-0.5">₹{item.price}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* CUSTOM 3D PRINTING SERVICE VIEW */}
        {activeView === 'custom' && (
          <section className={rounded-2xl border p-5 sm:p-8 space-y-6 ${surface}}>
            {/* Restored Top Header */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
                Bespoke 3D Printing Service
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Order Custom 3D Printed Parts
              </h1>
              <p className={text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}}>
                Upload your &apos;.stl&apos; file (we accept only .stl to protect the customer parametric data), dimensions and estimated weight are automatically calculated.
              </p>
            <