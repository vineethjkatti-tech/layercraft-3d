import React from 'react';
import { Info } from 'lucide-react';
import { useShop } from '../store/ShopContext.jsx';

export default function AboutView() {
  const { surface, isDark, setActiveView } = useShop();

  return (
    <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surface}`}>
      <div className="space-y-2 max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-400 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5" /> About LayerCraft 3D
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Precision Additive Manufacturing in Bengaluru
        </h1>
        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          LayerCraft 3D is an engineering-first 3D printing studio based in Rajajinagar, Bengaluru. We produce custom 3D printed parts from your <code className="text-cyan-400 font-semibold">.STL</code> files alongside our curated catalogue of in-house designed mechanical, functional, enclosure, and home decor components.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-cyan-400 font-bold text-sm micro-label">±0.1mm Tolerance</div>
          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Calibrated industrial FDM printers with strict dimensional inspection before every dispatch.
          </p>
        </div>
        <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-amber-400 font-bold text-sm">5 Engineering Materials</div>
          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            PLA, PETG, ABS, ASA &amp; TPU in curated color options for prototypes and end-use parts.
          </p>
        </div>
        <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-emerald-400 font-bold text-sm">48h – 72h Dispatch</div>
          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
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
  );
}
