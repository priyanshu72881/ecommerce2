"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/components/CartProvider";
import Image from "next/image";

export default function CategoryProducts({ category, tenant }) {
  const cart = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const tenantQuery = tenant ? `&tenantId=${tenant}` : "";
        const res = await fetch(`/api/products?category=${category}${tenantQuery}`);
        const data = await res.json();
        // API returns { success: true, products } shape
        setProducts(data.products || data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [category]);

  if (loading) return <div className="p-10 text-xl">Loading...</div>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-10">
      {products.length > 0 ? (
        products.map((p) => (
          <div
            key={p._id}
            className="border rounded-xl p-4 bg-white shadow hover:shadow-lg transition"
          >
            <Image
              src={p.images?.[0] || "/placeholder.png"}
              alt={p.name}
              width={200}
              height={200}
              className="object-contain w-full h-40"
            />
            <h3 className="font-semibold mt-3">{p.name}</h3>
            <p className="font-bold mt-1" style={{ color: 'var(--store-primary)' }}>₹{p.price}</p>
            <div className="mt-3">
              <button className="btn-primary" onClick={() => cart?.addToCart(p)}>
                Add
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No products found...</p>
      )}
    </div>
  );
}
