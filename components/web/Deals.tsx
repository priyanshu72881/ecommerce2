"use client";
import { useCart } from "@/components/CartProvider";

export default function Deals() {
  const cart = useCart();
  // 👉 Yaha extensions ke saath naam likho
  const products = [
    "p11.webp",
    "p12.webp",
    "p13.jpg",
    "p14.webp",
    
  ];

  return (
    <section className="py-10 px-4 sm:px-8 md:px-16 lg:px-24" style={{ background: 'var(--store-background, #f8fafc)' }}>
      <h2 className="text-2xl font-bold mb-5 text-black">Deals Of The Day</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((name, i) => (
          <div key={i} className="p-5 rounded-xl text-center shadow hover:shadow-lg" style={{ background: 'var(--store-secondary, #ecfdf5)' }}>
            <img
              src={`/${name}`}
              className="mx-auto h-32 object-contain"
              alt={name}
            />

            <p className="mt-4 text-lg font-semibold" style={{ color: 'var(--store-primary, #16a34a)' }}>₹100.00</p>

            <div className="mt-4">
              <button className="btn-primary" onClick={() => cart?.addToCart({ id: name, title: name, price: 100 })}>
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
