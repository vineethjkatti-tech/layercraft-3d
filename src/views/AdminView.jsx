import React from 'react';
import { useShop } from '../store/ShopContext.jsx';
import PricingConfigPanel from '../components/admin/PricingConfigPanel.jsx';
import ProductManagerPanel from '../components/admin/ProductManagerPanel.jsx';

export default function AdminView() {
  const { surface, isDark } = useShop();

  return (
    <section className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${surface}`}>
      <div className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
          Admin Controls
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Pricing &amp; Product Manager
        </h1>
        <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Tune the custom print pricing matrix and manage the in-house catalogue.
        </p>
      </div>

      <PricingConfigPanel />
      <ProductManagerPanel />
    </section>
  );
}
