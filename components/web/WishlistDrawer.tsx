"use client";

import React from 'react';
import { useCart } from '@/components/CartProvider';

export default function WishlistDrawer({ open, onCloseAction }: { open: boolean; onCloseAction: () => void }) {
  const cart = useCart();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/50" onClick={onCloseAction} />
      <div className="relative ml-auto w-full max-w-md bg-white p-4 overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Wishlist ({cart?.wishlistCount || 0})</h3>
          <button onClick={onCloseAction} className="text-gray-500">Close</button>
        </div>
        <div className="space-y-3">
          {cart?.wishlist?.length ? (
            cart.wishlist.map((p: any) => (
              <div key={p.id || p._id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={p.image} alt={p.title} className="w-14 h-14 object-contain" />
                  <div>
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm text-gray-500">{p.brand}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{p.price}</div>
                  <div className="flex items-center gap-2 justify-end mt-2">
                    <button onClick={() => cart?.removeFromWishlist(p.id || p._id)} className="px-2 py-1 bg-red-100 rounded">Remove</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div>No items in wishlist</div>
          )}
        </div>
      </div>
    </div>
  );
}
