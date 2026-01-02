"use client";

import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { useTheme } from "@/components/ThemeContext";

export default function Shop() {
  const cart = useCart();
  const { shopCardSize } = useTheme();

  const products = [
    { img: "/p1.avif", name: "Seeds of Change Organic Rice", company: "NestFood", price: 28.85, old: 32, off: 12 },
    { img: "/p2.webp", name: "All Natural Style Chicken Meatballs", company: "NestFood", price: 52.85, old: 55, off: 4 },
    { img: "/p3.jpg", name: "Angie's Sweet & Salty Kettle Corn", company: "Country Crock", price: 48.85, old: 60, off: 24 },
    { img: "/p4.jpg", name: "Foster Farms Takeout Crispy", company: "Country Crock", price: 17.85, old: 20, off: 10 },
    { img: "/p5.webp", name: "Blue Almonds Lightly Salted", company: "Country Crock", price: 23.85, old: 30, off: 8 },
    { img: "/p6.jpg", name: "Chobani Vanilla Greek Yogurt", company: "Country Crock", price: 54.85, old: 70, off: 20 },
    { img: "/p7.jpg", name: "Haagen Caramel Cone Ice Cream", company: "Hamberg Hel", price: 27.85, old: 35, off: 15 },
    { img: "/p8.jpg", name: "Beer Battered Fish Fillets", company: "Hamberg Hel", price: 23.85, old: 31, off: 8 },
    { img: "/p9.webp", name: "Stuffed Alaskan Fish", company: "Hamberg Hel", price: 35.85, old: 45, off: 6 },
    { img: "/p10.avif", name: "Canada Dry Ginger Ale", company: "Hamberg Hel", price: 32.85, old: 42, off: 25 },
  ];

  return (
    <section
      className="py-10 px-4 md:px-10 lg:px-24"
      style={{ background: "var(--store-background, #f8fafc)" }}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Popular Products
      </h2>

      {/* PRODUCTS GRID */}
      <div
        className="grid gap-5"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(var(--store-product-card-width, 245px), 1fr))",
        }}
      >
        {products.map((p, i) => (
          <div
            key={i}
            className="border rounded-xl p-3 hover:shadow-lg transition-all duration-200 relative bg-white overflow-hidden flex flex-col"
            style={{
              minWidth: "var(--store-product-card-width, 245px)",
              height: "var(--store-product-card-height, 300px)",
            }}
          >
            <span
              className="absolute top-2 left-2 text-white text-xs px-2 py-1 rounded"
              style={{ background: "var(--store-primary, #10b981)" }}
            >
              {p.off}% Off
            </span>

            <div className="relative w-full h-40 flex items-center justify-center">
              <Image
                src={p.img}
                alt={p.name}
                fill
                sizes="(max-width: 640px) 100vw, 300px"
                className="object-contain p-2"
              />
            </div>

            <h3 className="text-sm font-semibold text-gray-800 mt-3">
              {p.name}
            </h3>

            <p className="text-xs text-gray-500 mt-1">
              By{" "}
              <span style={{ color: "var(--store-primary, #10b981)" }}>
                {p.company}
              </span>
            </p>

            <div className="flex items-center gap-2 mt-2">
              <span
                className="font-bold"
                style={{ color: "var(--store-primary, #10b981)" }}
              >
                ₹{p.price}
              </span>
              <span className="text-gray-400 line-through text-xs">
                ₹{p.old}
              </span>
            </div>

            <button
              className="mt-3 w-full btn-primary"
              onClick={() => cart?.addToCart(p)}
            >
              + Add
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
