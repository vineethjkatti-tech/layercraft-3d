import React from 'react';
import { Layers, Search, Settings, ShoppingCart, User } from 'lucide-react';
import { THEMES } from '../../data/constants.js';
import { useShop } from '../../store/ShopContext.jsx';

export default function Header() {
  const {
    activeTheme,
    isDark,
    inputCls,
    activeView,
    setActiveView,
    currentUser,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    setSelectedMaterial,
    setSelectedProduct,
    cartCount,
    setCartOpen,
    themeId,
    setThemeId,
  } = useShop();

  return (
    <header
      className={`sticky top-0 z-40 h-16 border-b backdrop-blur-xl ${activeTheme.header}`}
    >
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
            className={`w-full rounded-full border pl-10 pr-4 py-1.5 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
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

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            title="Open Cart"
            aria-label={`Open cart, ${cartCount} items`}
            className={`relative flex items-center justify-center w-9 h-9 rounded-full border text-xs font-semibold ${
              isDark ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-slate-100'
            }`}
          >
            <ShoppingCart className="w-4 h-4 text-slate-200" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* 4-Theme Swatch Switcher */}
          <div
            className={`hidden sm:flex items-center gap-1 p-1 rounded-full border ${
              isDark ? 'border-slate-700 bg-slate-900/80' : 'border-slate-300 bg-slate-100'
            }`}
          >
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.label}
                aria-label={`Switch to ${t.label} theme`}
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
  );
}
