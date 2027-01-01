import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useShop } from '../../store/ShopContext.jsx';

export default function Toast() {
  const { toast } = useShop();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-cyan-500 text-slate-950 font-semibold text-sm px-4 py-2.5 rounded-xl shadow-lg"
    >
      <CheckCircle2 className="w-4 h-4" />
      {toast}
    </div>
  );
}
