"use client";
import { useCart } from "@/components/CartProvider";

export default function WishlistPage() {
  const cart = useCart();

  // ✅ FULL SAFETY (works for any CartProvider structure)
  const wishlist =
    (cart as any)?.wishlist ||
    (cart as any)?.wishlistItems ||
    [];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {wishlist.map((item: any, i: number) => (
            <div key={i} className="border p-4 rounded-lg bg-white shadow">
              <img
                src={item.img}
                alt={item.name}
                className="h-32 mx-auto object-contain"
              />
              <h2 className="font-semibold mt-2">{item.name}</h2>
              <p className="text-green-600 font-bold">₹{item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
