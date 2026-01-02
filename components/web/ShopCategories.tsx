"use client";

import React from 'react';
import { FaCarrot, FaAppleAlt, FaFish, FaCookieBite, FaWineBottle, FaIceCream } from "react-icons/fa";

interface CategoryItem {
  icon: React.ReactNode;
  title: string;
  items: number;
}

export default function ShopCategories() {
  const categories: CategoryItem[] = [
    { icon: <FaCarrot className="" style={{ color: 'var(--store-accent, #f97316)' }} />, title: "Vegetables", items: 34 },
    { icon: <FaAppleAlt className="" style={{ color: 'var(--store-primary, #10b981)' }} />, title: "Fresh Fruits", items: 18 },
    { icon: <FaFish className="text-blue-400" />, title: "Fish & Meat", items: 12 },
    { icon: <FaCookieBite className="text-yellow-600" />, title: "Snacks", items: 26 },
    { icon: <FaWineBottle className="text-red-500" />, title: "Drinks", items: 22 },
    { icon: <FaIceCream className="text-pink-500" />, title: "Ice Cream", items: 9 },
  ];

  return (
    <section className="py-12 px-4 sm:px-8 md:px-16 lg:px-24" style={{ background: 'var(--store-background, #f8fafc)' }}>
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Shop by Categories</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="border rounded-xl p-5 bg-white text-center shadow-sm hover:shadow-xl transition cursor-pointer"
            style={{ borderColor: 'var(--store-border, #e5e7eb)' }}
          >
            <div className="text-4xl flex justify-center mb-3">{cat.icon}</div>
            <h3 className="font-semibold text-gray-800">{cat.title}</h3>
            <p className="text-gray-500 text-sm">{cat.items} items</p>
          </div>
        ))}
      </div>
    </section>
  );
}
