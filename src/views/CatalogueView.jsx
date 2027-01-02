import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { CATEGORIES, MATERIALS_FILTER } from '../data/constants.js';
import { useShop } from '../store/ShopContext.jsx';
import ProductCard from '../components/catalogue/ProductCard.jsx';

export default function CatalogueView() {
  const {
    surface,
    isDark,
    inputCls,
    selectedCategory,
    setSelectedCategory,
    selectedMaterial,
    setSelectedMaterial,
    searchQuery,
    setActiveView,
    filteredProducts,
  } = useShop();

  return (
    <div>
      {selectedCategory !== 'All' && (
        <div className={`sticky top-[113px] z-20 mb-5 rounded-xl border px-4 py-2.5 backdrop-blur-xl flex flex-wrap items-center gap-2 text-xs ${isDark ? 'bg-slate-900/90 border-slate-800 text-slate-300' : 'bg-white/90 border-slate-200 text-slate-600'}`}>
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
        <section className={`rounded-2xl border p-6 sm:p-8 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${surface}`}>
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-400 mb-2">
              Precision Additive Manufacturing • Bengaluru
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Custom 3D Printing &amp; In-House Engineered Parts
            </h1>
            <p className={`text-sm mt-3 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              We manufacture custom 3D printed parts built precisely to your specifications and CAD files, while also offering a curated catalogue of our own in-house designed mechanical, functional, studio &amp; home decor components ready to ship.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className={`rounded-xl border px-4 py-3 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-lg sm:text-xl font-extrabold text-cyan-400 micro-label">±0.1mm</div>
              <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Tolerance</div>
            </div>
            <div className={`rounded-xl border px-4 py-3 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-lg sm:text-xl font-extrabold text-amber-400">48h - 72h</div>
              <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Avg Dispatch</div>
            </div>
            <div className={`rounded-xl border px-4 py-3 text-center ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-lg sm:text-xl font-extrabold text-emerald-400">5</div>
              <div className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Materials</div>
            </div>
          </div>
        </section>
      )}

      {/* Showing X products + Category & Material Dropdowns */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Showing {filteredProducts.length} in-house designed products
        </p>

        <div className="flex items-center gap-2">
          <select
            aria-label="Filter by Category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={`rounded-lg border px-3 py-1.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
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
            className={`rounded-lg border px-3 py-1.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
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
        <div className={`rounded-2xl border p-10 text-center ${surface}`}>
          <h2 className="text-lg sm:text-xl font-bold mb-2">
            We Are Not Yet There, we will soon have products coming-in into {selectedCategory} category
          </h2>
          <p className={`text-sm mb-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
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
              className={`px-4 py-2 rounded-lg border text-sm font-medium ${isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
            >
              Custom .STL Service
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
