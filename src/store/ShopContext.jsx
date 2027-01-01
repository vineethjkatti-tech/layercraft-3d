import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORIES,
  DEFAULT_PRICING_CONFIG,
  FILAMENT_COLORS,
  MATERIALS,
  THEMES,
} from '../data/constants.js';
import { parseSTLBuffer } from '../lib/stl.js';
import { calculateStlEstimate } from '../lib/pricing.js';
import {
  getAvailableColors,
  getAvailableMaterials,
  getCategoryLabel,
} from '../lib/products.js';
import {
  loadPricingConfig,
  loadProducts,
  loadUsers,
  normalizePricingConfig,
  normalizeProduct,
  savePricingConfig,
  saveProducts,
  saveUsers,
} from '../lib/storage.js';

const ShopContext = createContext(null);

const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateCaptcha() {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function createAuthForm() {
  return { name: '', email: '', password: '' };
}

function createProfileForm(user) {
  const nameParts = (user?.name || '').trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ');
  return {
    firstName,
    lastName,
    email: user?.email || '',
    altEmail: '',
    phone: '',
    altPhone: '',
  };
}

function createNewAddress() {
  return {
    label: 'Home',
    fullName: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  };
}

function createNewProductForm() {
  return {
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
  };
}

function createCustomStlForm() {
  return {
    material: 'PETG',
    color: 'BLACK',
    layerResolution: '0.2 mm',
    volumeCm3: 0,
    infill: 15,
    quantity: 1,
    fileName: '',
  };
}

export function ShopProvider({ children }) {
  const [themeId, setThemeId] = useState('cyan');
  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const isDark = activeTheme.isDark;
  const surface = activeTheme.surface;
  const inputCls = isDark
    ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-400'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500';

  const [activeView, setActiveView] = useState('catalogue');
  const [authMode, setAuthModeState] = useState('login');
  const [authError, setAuthError] = useState('');
  const [authForm, setAuthForm] = useState(createAuthForm);
  const [users, setUsers] = useState(loadUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [profileForm, setProfileForm] = useState(createProfileForm(null));
  const [shippingAddresses, setShippingAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState(createNewAddress);
  const [showAddAddress, setShowAddAddress] = useState(false);

  const [products, setProducts] = useState(loadProducts);
  const [newProductForm, setNewProductForm] = useState(createNewProductForm);
  const [pricingConfig, setPricingConfig] = useState(loadPricingConfig);

  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState('');

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQty, setDetailQty] = useState(1);
  const [detailMaterial, setDetailMaterial] = useState('PLA');
  const [detailColor, setDetailColor] = useState('BLACK');

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);
  const [uploadError, setUploadError] = useState('');

  const [customStlForm, setCustomStlForm] = useState(createCustomStlForm);
  const [stlMesh, setStlMesh] = useState(null);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  useEffect(() => {
    savePricingConfig(pricingConfig);
  }, [pricingConfig]);

  useEffect(
    () => () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    },
    []
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (selectedProduct) {
      const materials = getAvailableMaterials(selectedProduct);
      const mat = selectedProduct.material || materials[0] || 'PLA';
      const available = getAvailableColors(selectedProduct, mat);
      setDetailQty(1);
      setDetailMaterial(mat);
      setDetailColor(available.includes('BLACK') ? 'BLACK' : available[0]);
    }
  }, [activeView, selectedProduct, selectedCategory]);

  const showToast = (msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = setTimeout(() => setToast(''), 2500);
  };

  const setAuthMode = (mode) => {
    setAuthModeState(mode);
    setCaptchaError('');
    setAuthError('');
  };

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput('');
    setCaptchaError('');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setCaptchaError('');
    setAuthError('');

    if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      setCaptchaError('Incorrect captcha. Please try again.');
      return;
    }

    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password;

    if (!email || !password) {
      setAuthError('Email and password are required.');
      return;
    }

    if (authMode === 'signup') {
      const name = authForm.name.trim();
      if (!name) {
        setAuthError('Full name is required.');
        return;
      }
      if (users.some((user) => user.email === email)) {
        setAuthError('An account with this email already exists.');
        return;
      }
      const newUser = { name, email, password };
      const nextUsers = [...users, newUser];
      setUsers(nextUsers);
      saveUsers(nextUsers);
      setCurrentUser({ name, email });
      setProfileForm(createProfileForm({ name, email }));
      setAuthForm(createAuthForm());
      refreshCaptcha();
      showToast('Account created successfully');
      return;
    }

    const matched = users.find((user) => user.email === email && user.password === password);
    if (!matched) {
      setAuthError('Invalid email or password.');
      return;
    }
    setCurrentUser({ name: matched.name, email: matched.email });
    setProfileForm(createProfileForm(matched));
    setAuthForm(createAuthForm());
    refreshCaptcha();
    showToast(`Welcome back, ${matched.name}`);
  };

  const logout = () => {
    setCurrentUser(null);
    setProfileForm(createProfileForm(null));
    setAuthError('');
    setAuthModeState('login');
    refreshCaptcha();
    showToast('Logged out');
  };

  const saveProfile = (e) => {
    if (e) e.preventDefault();
    const email = profileForm.email.trim().toLowerCase();
    if (!email) {
      showToast('Email is required');
      return;
    }
    const name =
      `${profileForm.firstName} ${profileForm.lastName}`.trim() ||
      currentUser?.name ||
      'Customer';
    const previousEmail = currentUser?.email;
    setCurrentUser((prev) => (prev ? { ...prev, name, email } : prev));
    const nextUsers = users.map((user) =>
      user.email === previousEmail ? { ...user, name, email } : user
    );
    setUsers(nextUsers);
    saveUsers(nextUsers);
    showToast('Profile updated');
  };

  const addAddress = (e) => {
    if (e) e.preventDefault();
    const required = ['fullName', 'phone', 'line1', 'city', 'state', 'pincode'];
    if (required.some((field) => !String(newAddress[field] || '').trim())) {
      showToast('Please fill all required address fields');
      return;
    }
    setShippingAddresses((prev) => [
      ...prev,
      { ...newAddress, id: `addr-${Date.now()}`, label: newAddress.label || 'Home' },
    ]);
    setNewAddress(createNewAddress());
    setShowAddAddress(false);
    showToast('Shipping address added');
  };

  const removeAddress = (id) => {
    setShippingAddresses((prev) => prev.filter((address) => address.id !== id));
    showToast('Address removed');
  };

  const addToCart = (item) => {
    const quantity = Math.max(1, Math.floor(Number(item.quantity ?? item.qty) || 1));
    const unitPrice = Math.max(0, Number(item.unitPrice ?? item.price) || 0);
    const cartLine = {
      cartId: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      productId: item.id || null,
      name: item.name,
      price: unitPrice,
      quantity,
      material: item.material || null,
      color: item.color || null,
    };
    setCart((prev) => [...prev, cartLine]);
    showToast(`Added "${item.name}" to cart`);
  };

  const updateCartQty = (cartId, quantity) => {
    const nextQty = Math.floor(Number(quantity) || 0);
    setCart((prev) => {
      if (nextQty <= 0) return prev.filter((item) => item.cartId !== cartId);
      return prev.map((item) =>
        item.cartId === cartId ? { ...item, quantity: Math.min(999, nextQty) } : item
      );
    });
  };

  const removeCartItem = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const checkoutCart = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty');
      return;
    }
    const orderTotal = cartTotal;
    setCart([]);
    setCartOpen(false);
    showToast(`Order placed successfully — ₹${orderTotal}`);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matList = getAvailableMaterials(p);
      const matchMat =
        selectedMaterial === 'All' ||
        matList.includes(selectedMaterial) ||
        p.material === selectedMaterial;
      const matchQuery =
        !q ||
        (p.name || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q) ||
        (p.material || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchCat && matchMat && matchQuery;
    });
  }, [products, selectedCategory, selectedMaterial, searchQuery]);

  const updatePricingConfig = (updater) => {
    setPricingConfig((prev) =>
      normalizePricingConfig(typeof updater === 'function' ? updater(prev) : { ...prev, ...updater })
    );
  };

  const resetPricingConfig = () => {
    setPricingConfig(normalizePricingConfig(null));
    showToast('Pricing configuration reset');
  };

  const addProduct = () => {
    const name = newProductForm.name.trim();
    if (!name) {
      showToast('Product name is required');
      return false;
    }
    const price = Number(newProductForm.basePrice);
    if (!Number.isFinite(price) || price <= 0) {
      showToast('Enter a valid base price');
      return false;
    }
    const selectedMaterials = MATERIALS.filter((material) =>
      newProductForm.selectedMaterials.includes(material)
    );
    if (selectedMaterials.length === 0) {
      showToast('Select at least one material');
      return false;
    }

    const openingStock = Math.max(0, Math.floor(Number(newProductForm.openingStock) || 0));
    const primaryMaterial = selectedMaterials[0];
    const youtubeLinks = newProductForm.youtubeLinksText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const invalidLink = youtubeLinks.find((link) => !/^https?:\/\//i.test(link));
    if (invalidLink) {
      showToast('YouTube links must start with http:// or https://');
      return false;
    }

    const selectedColorsByMaterial = {};
    for (const material of selectedMaterials) {
      const chosen = newProductForm.selectedColorsByMaterial[material];
      selectedColorsByMaterial[material] =
        Array.isArray(chosen) && chosen.length > 0
          ? chosen
          : [...(FILAMENT_COLORS[material] || ['BLACK', 'WHITE'])];
    }

    const product = normalizeProduct({
      id: `p-${Date.now()}`,
      name,
      category: newProductForm.category,
      price,
      material: primaryMaterial,
      stock: openingStock > 0 ? 'In Stock' : 'Out of Stock',
      leadTime: newProductForm.leadTime.trim() || '48h Dispatch',
      description: newProductForm.description.trim(),
      dimensions: newProductForm.dimensions.trim() || '60 × 45 × 30 mm',
      openingStock,
      photos: newProductForm.photos,
      videos: newProductForm.videos,
      youtubeLinks,
      allowedMaterials: selectedMaterials,
      materialPriceAdjustments: Object.fromEntries(
        selectedMaterials.map((material) => [
          material,
          Number(newProductForm.materialPriceAdj[material]) || 0,
        ])
      ),
      selectedColorsByMaterial,
    });

    setProducts((prev) => [...prev, product]);
    setNewProductForm(createNewProductForm());
    setUploadError('');
    showToast(`Added "${name}" to catalogue`);
    return true;
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
    setSelectedProduct((prev) => (prev && prev.id === productId ? null : prev));
    showToast('Product removed');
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

    if (file.size > 25 * 1024 * 1024) {
      setStlMesh(null);
      setCustomStlForm((f) => ({ ...f, fileName: '', volumeCm3: 0 }));
      setUploadError('This .stl file is too large. Please upload a file under 25 MB.');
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
          showToast(`Loaded ${file.name} (${parsed.dims.x} × ${parsed.dims.y} × ${parsed.dims.z} mm)`);
          return;
        }
        setStlMesh(null);
        setCustomStlForm((f) => ({ ...f, fileName: '', volumeCm3: 0 }));
        setUploadError('Could not parse this .stl file. Please ensure it is a valid Binary or ASCII .stl mesh.');
      } catch {
        setStlMesh(null);
        setCustomStlForm((f) => ({ ...f, fileName: '', volumeCm3: 0 }));
        setUploadError('Could not parse this .stl file. Please ensure it is a valid Binary or ASCII .stl mesh.');
      }
    };
    reader.onerror = () => {
      setStlMesh(null);
      setCustomStlForm((f) => ({ ...f, fileName: '', volumeCm3: 0 }));
      setUploadError('Could not read this .stl file. Please try again.');
    };
    reader.readAsArrayBuffer(file);
  };

  const customStlEstimate = useMemo(
    () =>
      calculateStlEstimate({
        volumeCm3: customStlForm.volumeCm3,
        material: customStlForm.material,
        infill: customStlForm.infill,
        quantity: customStlForm.quantity,
        pricingConfig,
      }),
    [
      customStlForm.volumeCm3,
      customStlForm.material,
      customStlForm.infill,
      customStlForm.quantity,
      pricingConfig,
    ]
  );

  const value = {
    themeId,
    setThemeId,
    activeTheme,
    isDark,
    surface,
    inputCls,
    activeView,
    setActiveView,
    authMode,
    setAuthMode,
    authError,
    authForm,
    setAuthForm,
    currentUser,
    profileForm,
    setProfileForm,
    shippingAddresses,
    newAddress,
    setNewAddress,
    showAddAddress,
    setShowAddAddress,
    captchaCode,
    captchaInput,
    setCaptchaInput,
    captchaError,
    refreshCaptcha,
    handleAuthSubmit,
    logout,
    saveProfile,
    addAddress,
    removeAddress,
    products,
    newProductForm,
    setNewProductForm,
    resetNewProductForm: () => setNewProductForm(createNewProductForm()),
    addProduct,
    deleteProduct,
    pricingConfig,
    updatePricingConfig,
    resetPricingConfig,
    selectedCategory,
    setSelectedCategory,
    selectedMaterial,
    setSelectedMaterial,
    searchQuery,
    setSearchQuery,
    selectedProduct,
    setSelectedProduct,
    detailQty,
    setDetailQty,
    detailMaterial,
    setDetailMaterial,
    detailColor,
    setDetailColor,
    cart,
    cartOpen,
    setCartOpen,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    checkoutCart,
    cartCount,
    cartTotal,
    toast,
    showToast,
    uploadError,
    setUploadError,
    customStlForm,
    setCustomStlForm,
    stlMesh,
    handleStlFileSelect,
    customStlEstimate,
    filteredProducts,
    categories: CATEGORIES,
    materials: MATERIALS,
    getAvailableColors,
    getAvailableMaterials,
    getCategoryLabel,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within ShopProvider');
  return context;
}
