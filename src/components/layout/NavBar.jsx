import React from 'react';
import { Box, Upload } from 'lucide-react';
import { useShop } from '../../store/ShopContext.jsx';

const NAV_ITEMS = [
  { id: 'about', label: 'About Us', icon: null },
  { id: 'catalogue', label: 'Catalogue & Ready-to-Ship Parts', icon: Box },
  { id: 'custom', label: 'Custom 3D Printing Service', icon: Upload },
  { id: 'contact', label: 'Contact Us', icon: null },
];

export default function NavBar() {
  const { activeTheme, isDark, activeView, setActiveView, setSelectedProduct } = useShop();

  return (
    <nav className={`sticky top-16 z-30 border-b backdrop-blur-xl ${activeTheme.nav}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 sm:gap-4 overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveView(item.id);
                setSelectedProduct(null);
              }}
              className={`whitespace-nowrap flex items-center gap-2 px-3 py-3 text-xs sm:text-sm font-medium border-b-2 transition ${
                isActive
                  ? 'border-cyan-400 text-cyan-400 font-semibold'
                  : isDark
                    ? 'border-transparent text-slate-300 hover:text-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
