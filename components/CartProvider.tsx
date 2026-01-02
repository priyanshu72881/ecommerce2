"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null as any);

export function useCart() {
  return useContext(CartContext);
}

export default function CartProvider({ children }: any) {
  const [items, setItems] = useState<any[]>(() => {
    try {
      const s = typeof window !== 'undefined' && localStorage.getItem('cart_items');
      return s ? JSON.parse(s) : [];
    } catch (e) {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<any[]>(() => {
    try {
      const s = typeof window !== 'undefined' && localStorage.getItem('wishlist_items');
      return s ? JSON.parse(s) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cart_items', JSON.stringify(items));
      window.dispatchEvent(new Event('cart-change'));
    } catch (e) {}
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem('wishlist_items', JSON.stringify(wishlist));
      window.dispatchEvent(new Event('wishlist-change'));
    } catch (e) {}
  }, [wishlist]);

  useEffect(() => {
    // Listen for storage events and update state across tabs
    const onStorage = () => {
      try {
        const c = localStorage.getItem('cart_items');
        const w = localStorage.getItem('wishlist_items');
        setItems(c ? JSON.parse(c) : []);
        setWishlist(w ? JSON.parse(w) : []);
      } catch (e) {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addToCart = (product: any) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === product.id || p._id === product._id);
      if (found) {
        return prev.map((p) => (p.id === product.id || p._id === product._id ? { ...p, qty: (p.qty || 1) + 1 } : p));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (productId: any) => {
    setItems((prev) => prev.filter((p) => p.id !== productId && p._id !== productId));
  };

  const decrementFromCart = (productId: any) => {
    setItems((prev) => {
      return prev
        .map((p) => {
          if (p.id === productId || p._id === productId) {
            return { ...p, qty: (p.qty || 1) - 1 };
          }
          return p;
        })
        .filter((p) => (p.qty || 1) > 0);
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const placeOrder = async (tenantSlug?: string) => {
    const totalAmount = items.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0);
    const totalProducts = items.reduce((sum, item) => sum + (item.qty || 1), 0);
    const order = {
      id: Date.now().toString(),
      tenantSlug: tenantSlug || 'default',
      items: items.map(item => ({
        id: item.id || item._id,
        name: item.name,
        price: item.price,
        qty: item.qty || 1,
        image: item.img || item.image
      })),
      totalProducts,
      totalAmount,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (res.ok) {
        clearCart();
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  };

  const setItemDisplaySize = (productId: any, size: 'small' | 'medium' | 'large' | undefined) => {
    setItems((prev) => prev.map((p) => (p.id === productId || p._id === productId ? { ...p, displaySize: size } : p)));
  };

  const addToWishlist = (product: any) => {
    setWishlist((prev) => {
      const found = prev.find((p) => p.id === product.id || p._id === product._id);
      if (found) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId: any) => {
    setWishlist((prev) => prev.filter((p) => p.id !== productId && p._id !== productId));
  };

  const value = {
    items,
    wishlist,
    cartCount: items.reduce((a, b) => a + (b.qty || 1), 0),
    wishlistCount: wishlist.length,
    addToCart,
    removeFromCart,
    decrementFromCart,
    clearCart,
    placeOrder,
    addToWishlist,
    removeFromWishlist,
    setItemDisplaySize,
    setItems,
    setWishlist,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export { CartContext };
