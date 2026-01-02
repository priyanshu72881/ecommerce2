"use client";

import { useContext } from "react";
import { CartContext } from "../../components/CartProvider";
import { useRouter } from "next/navigation";

export default function OrderPage() {
  const { items, placeOrder } = useContext(CartContext);
  const router = useRouter();

  const totalAmount = items.reduce(
    (sum: number, item: any) =>
      sum + (item.price || 0) * (item.qty || 1),
    0
  );

  const handlePlaceOrder = async () => {
    // ❌ Yahan order FINAL save nahi karna
    // ✅ Sirf payment page pe le jana hai
    router.push("/payment");
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order Summary</h1>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item: any) => (
              <div
                key={item.id || item._id}
                className="flex items-center border p-4 rounded"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover mr-4"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price}</p>
                  <p className="text-gray-600">
                    Quantity: {item.qty || 1}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold">
                    ${((item.price || 0) * (item.qty || 1)).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-right">
            <p className="text-xl font-bold">
              Total: ${totalAmount.toFixed(2)}
            </p>
            <button
              onClick={handlePlaceOrder}
              className="mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
