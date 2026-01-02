"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCart } from "@/components/CartProvider";

export default function ProductPage({ params }: any) {
  const { id } = params;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const cart = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data?.product || data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading)
    return <p className="text-center mt-10">Loading...</p>;

  if (!product)
    return <p className="text-center mt-10">Product not found</p>;

  // ✅ SAFE IMAGE PATH
  const imageSrc =
    product.images?.[0] ||
    product.image ||
    "/img1.webp"; // fallback image

  return (
    <div className="max-w-5xl mx-auto mt-10 p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* IMAGE SECTION */}
        <div className="relative w-full h-[400px]">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            className="object-contain rounded-lg shadow"
            priority
          />
        </div>

        {/* INFO SECTION */}
        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-700 mb-4">
            {product.description}
          </p>

          <p
            className="text-2xl font-semibold mb-6"
            style={{ color: "var(--store-primary, #16a34a)" }}
          >
            ₹{product.price}
          </p>

          <button
            className="px-6 py-3 rounded-lg text-white bg-green-600 hover:bg-green-700 transition"
            onClick={() => cart?.addToCart(product)}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}
