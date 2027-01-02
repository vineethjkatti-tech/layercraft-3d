import React from 'react';
import { Package, Upload } from 'lucide-react';
import {
  FILAMENT_COLORS,
  LAYER_RESOLUTIONS,
  MATERIALS,
} from '../data/constants.js';
import { useShop } from '../store/ShopContext.jsx';
import StlViewer from '../components/custom/StlViewer.jsx';

export default function CustomStlView() {
  const {
    surface,
    isDark,
    inputCls,
    customStlForm,
    setCustomStlForm,
    stlMesh,
    handleStlFileSelect,
    uploadError,
    customStlEstimate,
    addToCart,
  } = useShop();

  const availableColors = FILAMENT_COLORS[customStlForm.material] || ['BLACK', 'WHITE'];

  const updateForm = (patch) => setCustomStlForm((form) => ({ ...form, ...patch }));

  const handleMaterialChange = (material) => {
    const nextColors = FILAMENT_COLORS[material] || ['BLACK', 'WHITE'];
    setCustomStlForm((form) => ({
      ...form,
      material,
      color: nextColors.includes(form.color) ? form.color : nextColors[0],
    }));
  };

  const handleAddCustomToCart = () => {
    if (!stlMesh || !customStlForm.fileName || customStlEstimate.unitPrice <= 0) return;
    const quantity = Math.max(1, Math.floor(Number(customStlForm.quantity) || 1));
    addToCart({
      id: `custom-${customStlForm.fileName}`,
      name: `Custom Print — ${customStlForm.fileName} (${customStlForm.material}, ${customStlForm.color})`,
      price: customStlEstimate.unitPrice,
      unitPrice: customStlEstimate.unitPrice,
      quantity,
      material: customStlForm.material,
      color: customStlForm.color,
    });
  };

  return (
    <section className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${surface}`}>
      {/* Restored Top Header */}
      <div className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
          Bespoke 3D Printing Service
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Order Custom 3D Printed Parts
        </h1>
        <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Upload your &apos;.stl&apos; file (we accept only .stl to protect the customer's parametric data), dimensions and estimated weight are automatically calculated.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
        {/* Left: upload + 3D preview */}
        <div className={`rounded-xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Upload .STL Model
          </h3>

          <label
            className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-5 text-center cursor-pointer transition ${
              isDark
                ? 'border-slate-700 bg-slate-950/60 hover:border-cyan-400'
                : 'border-slate-300 bg-white hover:border-cyan-500'
            }`}
          >
            <Upload className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-semibold break-all">
              {customStlForm.fileName || 'Choose a .stl file'}
            </span>
            <span className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Binary or ASCII .stl up to 25 MB
            </span>
            <input
              type="file"
              accept=".stl"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                handleStlFileSelect(file);
                e.target.value = '';
              }}
            />
          </label>

          {uploadError && (
            <p className="text-xs font-medium text-red-400">{uploadError}</p>
          )}

          {stlMesh ? (
            <div className="space-y-3">
              <StlViewer mesh={stlMesh} isDark={isDark} />
              <div className="flex flex-wrap gap-2 text-[11px] font-medium">
                <span className={`px-2.5 py-1 rounded-lg border micro-label ${isDark ? 'border-slate-700 bg-slate-900 text-slate-300' : 'border-slate-300 bg-white text-slate-700'}`}>
                  X: {stlMesh.dims.x} mm
                </span>
                <span className={`px-2.5 py-1 rounded-lg border micro-label ${isDark ? 'border-slate-700 bg-slate-900 text-slate-300' : 'border-slate-300 bg-white text-slate-700'}`}>
                  Y: {stlMesh.dims.y} mm
                </span>
                <span className={`px-2.5 py-1 rounded-lg border micro-label ${isDark ? 'border-slate-700 bg-slate-900 text-slate-300' : 'border-slate-300 bg-white text-slate-700'}`}>
                  Z: {stlMesh.dims.z} mm
                </span>
                <span className={`px-2.5 py-1 rounded-lg border micro-label ${isDark ? 'border-slate-700 bg-slate-900 text-slate-300' : 'border-slate-300 bg-white text-slate-700'}`}>
                  Volume: {stlMesh.volumeCm3} cm³
                </span>
              </div>
            </div>
          ) : (
            <div className={`rounded-xl border p-6 min-h-[200px] flex flex-col items-center justify-center text-center gap-2 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
              <Package className="w-12 h-12 text-cyan-400 opacity-80" />
              <div className="text-sm font-semibold">No .stl model loaded yet</div>
              <p className={`text-xs max-w-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Choose a Binary or ASCII .stl file to preview it here and unlock instant pricing.
              </p>
            </div>
          )}
        </div>

        {/* Right: parameters + estimate */}
        <div className="space-y-4">
          <div className={`rounded-xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Print Parameters
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-semibold block mb-1">Material</span>
                <select
                  value={customStlForm.material}
                  onChange={(e) => handleMaterialChange(e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                >
                  {MATERIALS.map((material) => (
                    <option key={material} value={material}>
                      {material}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold block mb-1">Color</span>
                <select
                  value={customStlForm.color}
                  onChange={(e) => updateForm({ color: e.target.value })}
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                >
                  {availableColors.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold block mb-1">Layer Resolution</span>
                <select
                  value={customStlForm.layerResolution}
                  onChange={(e) => updateForm({ layerResolution: e.target.value })}
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                >
                  {LAYER_RESOLUTIONS.map((resolution) => (
                    <option key={resolution} value={resolution} className="micro-label">
                      {resolution}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold block mb-1">Infill (%)</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={5}
                  value={customStlForm.infill}
                  onChange={(e) =>
                    updateForm({
                      infill: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                    })
                  }
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                />
              </label>
            </div>

            <div>
              <div className="text-xs font-semibold mb-1.5">Quantity</div>
              <div className={`inline-flex items-center rounded-xl border ${isDark ? 'bg-slate-950/80 border-slate-700' : 'bg-white border-slate-300'}`}>
                <button
                  type="button"
                  onClick={() =>
                    updateForm({ quantity: Math.max(1, (Number(customStlForm.quantity) || 1) - 1) })
                  }
                  className="px-3.5 py-2.5 text-lg font-medium hover:text-cyan-400"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-3 font-bold text-sm">{customStlForm.quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateForm({
                      quantity: Math.min(999, (Number(customStlForm.quantity) || 1) + 1),
                    })
                  }
                  className="px-3.5 py-2.5 text-lg font-medium hover:text-cyan-400"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className={`rounded-xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Instant Estimate
              </h3>
              {stlMesh ? (
                <span className={`text-[11px] font-medium micro-label ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {stlMesh.volumeCm3} cm³
                </span>
              ) : (
                <span className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Awaiting .stl
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Est. Weight</div>
                <div className="font-bold">{customStlEstimate.weightGrams} g</div>
              </div>
              <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Print Time</div>
                <div className="font-bold">{customStlEstimate.printHours} h</div>
              </div>
              <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Price / Gram</div>
                <div className="font-bold">₹{customStlEstimate.pricePerGram}</div>
              </div>
              <div className={`rounded-xl border p-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Unit Price</div>
                <div className="font-bold">₹{customStlEstimate.unitPrice}</div>
              </div>
            </div>

            <button
              type="button"
              disabled={!stlMesh || customStlEstimate.unitPrice <= 0}
              onClick={handleAddCustomToCart}
              className="w-full py-3 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add to Cart — ₹{customStlEstimate.totalPrice}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
