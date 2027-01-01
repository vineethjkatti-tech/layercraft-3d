import React from 'react';
import { ShoppingCart, Trash2, X } from 'lucide-react';
import { useShop } from '../../store/ShopContext.jsx';

export default function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    cartCount,
    cartTotal,
    updateCartQty,
    removeCartItem,
    clearCart,
    checkoutCart,
    activeTheme,
    isDark,
    setActiveView,
    setSelectedProduct,
  } = useShop();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
      />
      <aside
        className={`relative w-full max-w-md h-full overflow-y-auto border-l p-5 flex flex-col gap-4 ${activeTheme.surface}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-teal-400 to-cyan-500 flex items-center justify-center shadow-md">
              <ShoppingCart className="w-4 h-4 text-white" />
            </span>
            <div>
              <h2 className="text-lg font-bold tracking-tight">Your Cart</h2>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            title="Close cart"
            className={`p-2 rounded-xl border transition ${
              isDark
                ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                : 'border-slate-300 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className={`flex-1 rounded-xl border p-6 flex flex-col items-center justify-center text-center gap-3 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <ShoppingCart className="w-10 h-10 text-cyan-400 opacity-80" />
            <div className="font-semibold text-sm">Your cart is empty</div>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Browse the catalogue or upload a .STL file to get an instant quote.
            </p>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setActiveView('catalogue');
                setSelectedProduct(null);
              }}
              className="mt-1 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition"
            >
              Browse Catalogue
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3">
              {cart.map((item) => (
                <div
                  key={item.cartId}
                  className={`rounded-xl border p-4 space-y-3 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm break-words">{item.name}</div>
                      <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        ₹{item.price} each
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.cartId)}
                      title="Remove item"
                      aria-label={`Remove ${item.name} from cart`}
                      className={`p-1.5 rounded-lg border transition ${
                        isDark
                          ? 'border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/40'
                          : 'border-slate-300 text-slate-500 hover:text-red-600 hover:border-red-400'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className={`inline-flex items-center rounded-xl border ${isDark ? 'bg-slate-950/80 border-slate-700' : 'bg-white border-slate-300'}`}>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartId, item.quantity - 1)}
                        className="px-3 py-1.5 text-base font-medium hover:text-cyan-400"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-2.5 font-bold text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartId, item.quantity + 1)}
                        className="px-3 py-1.5 text-base font-medium hover:text-cyan-400"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold text-sm">₹{item.price * item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={`border-t pt-4 space-y-3 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between text-sm">
                <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>Subtotal</span>
                <span className="text-xl font-extrabold">₹{cartTotal}</span>
              </div>
              <button
                type="button"
                onClick={checkoutCart}
                className="w-full py-2.5 px-5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
              >
                Place Order — ₹{cartTotal}
              </button>
              <button
                type="button"
                onClick={clearCart}
                className={`w-full py-2 rounded-xl border text-xs font-semibold transition ${
                  isDark
                    ? 'border-slate-700 hover:bg-slate-800 text-slate-300'
                    : 'border-slate-300 hover:bg-slate-100 text-slate-700'
                }`}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
