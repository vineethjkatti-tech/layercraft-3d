import React from 'react';
import { RotateCcw } from 'lucide-react';
import { DEFAULT_PRICING_CONFIG, MATERIALS } from '../../data/constants.js';
import { useShop } from '../../store/ShopContext.jsx';

const GLOBAL_FIELDS = [
  { key: 'shippingPerKg', label: 'Shipping / kg (₹)' },
  { key: 'electricityPerHour', label: 'Electricity / hour (₹)' },
  { key: 'gramsPerHour', label: 'Default Speed (g / hour)' },
  { key: 'wastagePercent', label: 'Wastage (%)' },
  { key: 'profitMarginPercent', label: 'Profit Markup (%)' },
];

const INFILL_KEYS = Object.keys(DEFAULT_PRICING_CONFIG.infillTimeFactorByPercent);

export default function PricingConfigPanel() {
  const { pricingConfig, updatePricingConfig, resetPricingConfig, isDark, inputCls } = useShop();

  const setGlobal = (key, value) => {
    updatePricingConfig((prev) => ({ ...prev, [key]: Number(value) }));
  };

  const setMaterialValue = (section, material, value) => {
    updatePricingConfig((prev) => ({
      ...prev,
      [section]: { ...prev[section], [material]: Number(value) },
    }));
  };

  const setInfillValue = (key, value) => {
    updatePricingConfig((prev) => ({
      ...prev,
      infillTimeFactorByPercent: {
        ...prev.infillTimeFactorByPercent,
        [key]: Number(value),
      },
    }));
  };

  const fieldCls = `w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`;
  const cardCls = `rounded-xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`;
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className={cardCls}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Pricing Matrix
          </h3>
          <p className={`text-xs mt-1 ${mutedText}`}>
            Used for instant custom .STL quotes.
          </p>
        </div>
        <button
          type="button"
          onClick={resetPricingConfig}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
            isDark
              ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
              : 'border-slate-300 hover:bg-slate-100 text-slate-700'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {GLOBAL_FIELDS.map((field) => (
          <label key={field.key} className="block">
            <span className="text-xs font-semibold block mb-1">{field.label}</span>
            <input
              type="number"
              min={0}
              step="any"
              value={pricingConfig[field.key]}
              onChange={(e) => setGlobal(field.key, e.target.value)}
              className={fieldCls}
            />
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Material Cost &amp; Speed
          </h4>
          <div className="space-y-2">
            {MATERIALS.map((material) => (
              <div key={material} className="grid grid-cols-[64px_1fr_1fr] items-center gap-2">
                <span className="text-xs font-semibold">{material}</span>
                <label className="block">
                  <span className={`text-[11px] block mb-1 ${mutedText}`}>₹ / kg</span>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    aria-label={`${material} cost per kg`}
                    value={pricingConfig.materials[material]}
                    onChange={(e) => setMaterialValue('materials', material, e.target.value)}
                    className={fieldCls}
                  />
                </label>
                <label className="block">
                  <span className={`text-[11px] block mb-1 ${mutedText}`}>g / hour</span>
                  <input
                    type="number"
                    min={1}
                    step="any"
                    aria-label={`${material} print speed`}
                    value={pricingConfig.printSpeedByMaterial[material]}
                    onChange={(e) =>
                      setMaterialValue('printSpeedByMaterial', material, e.target.value)
                    }
                    className={fieldCls}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Infill Time Factor
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {INFILL_KEYS.map((key) => (
              <label key={key} className="block">
                <span className={`text-[11px] block mb-1 ${mutedText}`}>{key}% infill</span>
                <input
                  type="number"
                  min={0.1}
                  step="0.05"
                  value={pricingConfig.infillTimeFactorByPercent[key]}
                  onChange={(e) => setInfillValue(Number(key), e.target.value)}
                  className={fieldCls}
                />
              </label>
            ))}
          </div>
          <p className={`text-[11px] ${mutedText}`}>
            Values are interpolated linearly between infill percentages.
          </p>
        </div>
      </div>
    </div>
  );
}
