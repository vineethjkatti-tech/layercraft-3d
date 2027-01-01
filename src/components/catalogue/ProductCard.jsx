import React from 'react';
import { Package } from 'lucide-react';
import { useShop } from '../../store/ShopContext.jsx';

export default function ProductCard({ product }) {
  const { isDark, surface, setSelectedProduct, addToCart, getCategoryLabel } = useShop();

  return (
    <div
      className={`rounded-2xl border p-4 flex flex-col justify-between transition hover:border-cyan-500/60 ${surface}`}
    >
      <div>
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className={`w-full h-36 rounded-xl mb-3 flex items-center justify-center ${isDark ? 'bg-slate-800/70' : 'bg-slate-100'}`}
        >
          <Package className="w-12 h-12 text-cyan-400 opacity-80" />
        </button>
        <span className="text-[11px] font-medium text-cyan-400">
          {getCategoryLabel(product.category)}
        </span>
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="block text-left font-semibold mt-1 hover:text-cyan-400 transition"
        >
          {product.name}
        </button>
        <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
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
  );
}
