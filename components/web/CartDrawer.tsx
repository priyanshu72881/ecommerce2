"use client";

import React from 'react';
import { useCart } from '@/components/CartProvider';

export default function CartDrawer({ open, onCloseAction }: { open: boolean; onCloseAction: () => void }) {
  const cart = useCart();
  const [themeTick, setThemeTick] = React.useState(0);
  React.useEffect(() => {
    const onThemeChange = () => setThemeTick(t => t + 1);
    window.addEventListener('theme-change', onThemeChange as EventListener);
    window.addEventListener('storage', onThemeChange);
    return () => {
      window.removeEventListener('theme-change', onThemeChange as EventListener);
      window.removeEventListener('storage', onThemeChange);
    };
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/50" onClick={onCloseAction} />
      <div className="relative ml-auto w-full max-w-md bg-white p-4 overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Cart ({cart?.cartCount || 0})</h3>
          <button onClick={onCloseAction} className="text-gray-500">Close</button>
        </div>
        <div className="space-y-3">
            {cart?.items?.length ? (
            cart.items.map((p: any) => (
              <div key={p.id || p._id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Image size uses per-item override if set, otherwise fallback to CSS variable from theme */}
                  <img
                    src={p.image}
                    alt={p.title}
                    className="object-contain"
                    style={{
                      width: ((): any => {
                        if (p.displaySize === 'small') return '200px';
                        if (p.displaySize === 'large') return '288px';
                        if (p.displaySize === 'medium') return '245px';
                        // fallback to home size, then shop size, then product var
                        const home = localStorage.getItem('store_card_home');
                        const shop = localStorage.getItem('store_card_shop');
                        const g = home || shop || 'medium';
                        if (g === 'small') return '250px';
                        if (g === 'large') return '350px';
                        if (g === 'medium') return '300px';
                        return 'var(--store-product-card-width, 245px)';
                      })(),
                      height: 'var(--store-product-card-height, 300px)'
                    }}
                  />
                  <div>
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm text-gray-500">{p.brand}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{p.price}</div>
                  <div className="text-sm text-gray-500">Qty: {p.qty || 1}</div>
                  <div className="flex items-center gap-2 justify-end mt-2">
                    <button onClick={() => cart?.decrementFromCart(p.id || p._id)} className="px-2 py-1 bg-gray-100 rounded">-</button>
                    <button onClick={() => cart?.removeFromCart(p.id || p._id)} className="px-2 py-1 bg-red-100 rounded">Remove</button>
                  </div>
                  {/* Size buttons to change per-item display size */}
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => cart?.setItemDisplaySize(p.id || p._id, undefined)} className={`px-2 py-1 rounded ${typeof p.displaySize === 'undefined' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                      Auto
                    </button>
                    {['small', 'medium', 'large'].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => cart?.setItemDisplaySize(p.id || p._id, sz as any)}
                        className={`px-2 py-1 rounded ${p.displaySize === sz ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div>No items in cart</div>
          )}
        </div>
      </div>
    </div>
  );
}
