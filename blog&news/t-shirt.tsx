"use client";

import Image from "next/image";
import tshirts from "@/data/tshirt.json";
import { useCart } from "@/components/CartProvider";
import { useTheme } from "@/components/ThemeContext";

export default function Tshirt() {
  const cart = useCart();
  const { shopCardSize } = useTheme(); // future-safe (CSS vars use ho rahi hain)

  return (
    <section
      className="py-10 px-4 md:px-10 lg:px-24"
      style={{ background: "var(--store-background, #f8fafc)" }}
    >
      {/* <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        T-Shirts Collection
      </h2> */}

      {/* PRODUCTS GRID — SAME AS SHOP */}
      <div
        className="grid gap-5"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(var(--store-product-card-width, 245px), 1fr))",
        }}
      >
        {tshirts.map((t: any) => (
          <div
            key={t.id}
            className="border rounded-xl p-3 hover:shadow-lg transition-all duration-200 relative bg-white overflow-hidden flex flex-col"
            style={{
              minWidth: "var(--store-product-card-width, 245px)",
              height: "var(--store-product-card-height, 300px)",
            }}
          >
            {/* IMAGE */}
            <div className="relative w-full h-40 flex items-center justify-center">
              <Image
                src={t.image}
                alt={t.name}
                fill
                className="object-contain p-2"
              />
            </div>

            {/* NAME */}
            <h3 className="text-sm font-semibold text-gray-800 mt-3">
              {t.name}
            </h3>

            {/* PRICE */}
            <div className="flex items-center gap-2 mt-2">
              <span
                className="font-bold"
                style={{ color: "var(--store-primary, #10b981)" }}
              >
                ₹{t.price}
              </span>
            </div>

            {/* ADD TO CART */}
            <button
              className="mt-3 w-full btn-primary"
              onClick={() =>
                cart?.addToCart({
                  id: t.id,
                  name: t.name,
                  price: t.price,
                  image: t.image,
                  qty: 1,
                })
              }
            >
              + Add
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
