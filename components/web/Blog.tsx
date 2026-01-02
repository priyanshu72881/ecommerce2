"use client";
import { useState } from "react";
import Image from "next/image";
import { useTheme } from "@/components/ThemeContext";
import { useCart } from "@/components/CartProvider";

import Shirt from "@/app/blog&news/shirt";
import Tshirt from "@/app/blog&news/t-shirt";
import Shoe from "@/app/blog&news/shoe";
import Sunglass from "@/app/blog&news/sunglass";
import Jeans from "@/app/blog&news/jeans";

import all from "@/data/all.json";

export default function Blog() {
  const { blogCardSize } = useTheme();
  const cart = useCart();

  const [activeCategory, setActiveCategory] = useState<
    "blog" | "shoe" | "shirt" | "tshirt" | "sunglass" | "jeans"
  >("blog");

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-600">
          Blog & News
        </h1>
        <p className="text-gray-500">Trendy Outfits & Style Advice</p>

        {/* CATEGORY BUTTONS */}
        <div className="flex justify-center gap-3 flex-wrap mt-4">
          <Btn label="All" active={activeCategory==="blog"} onClick={() => setActiveCategory("blog")} />
          <Btn label="Shoes" active={activeCategory==="shoe"} onClick={() => setActiveCategory("shoe")} />
          <Btn label="Shirts" active={activeCategory==="shirt"} onClick={() => setActiveCategory("shirt")} />
          <Btn label="T-Shirts" active={activeCategory==="tshirt"} onClick={() => setActiveCategory("tshirt")} />
          <Btn label="Sunglasses" active={activeCategory==="sunglass"} onClick={() => setActiveCategory("sunglass")} />
          <Btn label="Jeans" active={activeCategory==="jeans"} onClick={() => setActiveCategory("jeans")} />
        </div>
      </div>

      {/* ALL TAB (from all.json) */}
      {activeCategory === "blog" && (
        <div
          className="grid gap-5"
          style={{
            gridTemplateColumns:
              "repeat(auto-fit, minmax(var(--store-blog-card-width, 245px), 1fr))",
          }}
        >
          {all.map((item: any) => (
            <div
              key={item.id}
              className="border rounded-xl p-3 hover:shadow-lg transition-all duration-200 bg-white flex flex-col"
              style={{
                minWidth: "var(--store-blog-card-width, 245px)",
                height: "var(--store-blog-card-height, 320px)",
              }}
            >
              {/* IMAGE */}
              <div className="relative w-full h-40 flex items-center justify-center">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2"
                />
              </div>

              {/* NAME */}
              <h3 className="text-sm font-semibold mt-3">
                {item.name}
              </h3>

              {/* CATEGORY */}
              <p className="text-xs text-gray-500 mt-1">
                {item.category}
              </p>

              {/* PRICE */}
              <span
                className="font-bold mt-2"
                style={{ color: "var(--store-primary, #10b981)" }}
              >
                ₹{item.price}
              </span>

              {/* ADD TO CART */}
              <button
                className="mt-3 w-full btn-primary"
                onClick={() =>
                  cart?.addToCart({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    qty: 1,
                  })
                }
              >
                + Add
              </button>
            </div>
          ))}
        </div>
      )}

      {/* CATEGORY PAGES */}
      {activeCategory === "shoe" && <Shoe />}
      {activeCategory === "shirt" && <Shirt />}
      {activeCategory === "tshirt" && <Tshirt />}
      {activeCategory === "sunglass" && <Sunglass />}
      {activeCategory === "jeans" && <Jeans />}
    </div>
  );
}

function Btn({ label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1 border rounded-full text-sm
        ${active ? "bg-green-600 text-white" : "text-gray-600"}`}
    >
      {label}
    </button>
  );
}
