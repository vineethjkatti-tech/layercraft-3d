import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Package,
  Shield,
  Truck,
} from 'lucide-react';
import { COLOR_SWATCH_MAP } from '../data/constants.js';
import { useShop } from '../store/ShopContext.jsx';

const DETAIL_CATEGORY_CHIPS = [
  'Mechanical Parts',
  'Enclosures',
  'Gadgets',
  'Home Decor',
  'Engineering',
];

export default function ProductDetailView() {
  const {
    surface,
    isDark,
    selectedProduct,
    setSelectedProduct,
    setSelectedCategory,
    setActiveView,
    products,
    detailQty,
    setDetailQty,
    detailMaterial,
    setDetailMaterial,
    detailColor,
    setDetailColor,
    addToCart,
    getAvailableColors,
    getAvailableMaterials,
    getCategoryLabel,
  } = useShop();

  if (!selectedProduct) return null;

  const availableMaterials = getAvailableMaterials(selectedProduct);
  const matAdj = Number(selectedProduct.materialPriceAdjustments?.[detailMaterial] || 0);
  const effectiveUnitPrice = Number(selectedProduct.price || 0) + matAdj;
  const availableColors = getAvailableColors(selectedProduct, detailMaterial);

  return (
    <div className="space-y-6">
      {/* Frozen Breadcrumb & Category Switcher Bar */}
      <div className={`sticky top-[113px] z-20 rounded-2xl border p-4 backdrop-blur-xl space-y-3 ${isDark ? 'bg-slate-900/95 border-slate-800 text-slate-300' : 'bg-white/95 border-slate-200 text-slate-600'}`}>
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
            {getCategoryLabel(selectedProduct.category)}
          </button>
          <span className="opacity-50">/</span>
          <span className={`truncate max-w-[200px] sm:max-w-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            {selectedProduct.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DETAIL_CATEGORY_CHIPS.map((cat) => (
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
      <section className={`rounded-2xl border p-5 sm:p-8 ${surface}`}>
        <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-8 items-start">
          {/* Media Box (Left Side) */}
          <div className="space-y-3 md:sticky md:top-[225px]">
            <div className={`rounded-2xl border p-6 flex items-center justify-center min-h-[280px] overflow-hidden ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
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
            {(selectedProduct.photos?.length > 1 ||
              selectedProduct.videos?.length > 0 ||
              selectedProduct.youtubeLinks?.length > 0) && (
              <div className="space-y-2">
                {selectedProduct.photos?.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.photos.slice(1).map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`${selectedProduct.name} ${idx + 2}`}
                        className={`w-16 h-16 object-cover rounded-lg border ${isDark ? 'border-slate-700' : 'border-slate-300'}`}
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
                        className={`w-full max-h-48 rounded-xl border ${isDark ? 'border-slate-700 bg-black' : 'border-slate-300 bg-black'}`}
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
                        rel="noopener noreferrer"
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
                {getCategoryLabel(selectedProduct.category)}
              </span>
              <span className="px-2.5 py-0.5 rounded-full micro-label text-[11px] border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                {(selectedProduct.stock || 'In Stock').toUpperCase()} ({selectedProduct.openingStock ?? 30})
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {selectedProduct.name}
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold">₹{effectiveUnitPrice}</span>
                <span className={`text-sm line-through ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  ₹{Math.round(effectiveUnitPrice * 1.25)}
                </span>
              </div>
              <div className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                <Clock className="w-4 h-4" />
                Dispatch: {selectedProduct.leadTime || '1–2 business days'}
              </div>
            </div>

            {/* Material Selector */}
            <div>
              <div className="text-xs font-semibold mb-2">
                Material: <span className="text-cyan-400">{detailMaterial}</span>
                {matAdj !== 0 && (
                  <span className="ml-2 text-amber-400">
                    ({matAdj > 0 ? `+₹${matAdj}` : `-₹${Math.abs(matAdj)}`})
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {availableMaterials.map((mat) => {
                  const adj = Number(selectedProduct.materialPriceAdjustments?.[mat] || 0);
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => {
                        const nextColors = getAvailableColors(selectedProduct, mat);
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
                    aria-label={colorName}
                    aria-pressed={detailColor === colorName}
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
            <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className={`text-[11px] font-medium mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Dimensions
              </div>
              <div className="text-sm font-bold micro-label">{selectedProduct.dimensions || '54 × 48 × 38 mm'}</div>
            </div>

            {/* Quantity Stepper + Gradient Add to Cart */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <div className={`inline-flex items-center rounded-xl border ${isDark ? 'bg-slate-950/80 border-slate-700' : 'bg-white border-slate-300'}`}>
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
                    name: `${selectedProduct.name} (${detailMaterial}, ${detailColor})`,
                    price: effectiveUnitPrice,
                    unitPrice: effectiveUnitPrice,
                    quantity: detailQty,
                    material: detailMaterial,
                    color: detailColor,
                  })
                }
                className="flex-1 py-3 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
              >
                Add to Cart — ₹{effectiveUnitPrice * detailQty}
              </button>
            </div>

            {/* Description & Highlights */}
            <div className={`pt-4 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2.5">
                Description &amp; Highlights
              </h3>
              <ul className={`space-y-1.5 text-sm list-disc list-inside ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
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
      <section className={`rounded-2xl border p-6 space-y-5 ${surface}`}>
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
      <section className={`rounded-2xl border p-6 space-y-4 ${surface}`}>
        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">More Products</h3>
        <div className="space-y-3">
          {products
            .filter((p) => p.id !== selectedProduct.id)
            .map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedProduct(item)}
                className={`w-full rounded-xl border p-3.5 flex items-center gap-4 text-left transition hover:border-cyan-400/60 ${
                  isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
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
  );
}
