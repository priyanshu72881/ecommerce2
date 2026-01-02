"use client";

import { useCart } from "@/components/CartProvider";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PaymentPage() {
  const cart = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const fakeOnlinePayment = () => {
    setLoading(true);

    setTimeout(() => {
      cart?.placeOrder(); // save order
      setLoading(false);
      router.push("/order-success");
    }, 2000); // 2 sec fake processing
  };

  const handleCOD = () => {
    cart?.placeOrder();
    router.push("/order-success");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Select Payment Method</h1>

      <div className="space-y-4">
        <button
          onClick={fakeOnlinePayment}
          className="w-full border p-4 rounded-lg hover:bg-gray-50 transition"
        >
          💳 Pay with Card (Demo)
        </button>

        <button
          onClick={fakeOnlinePayment}
          className="w-full border p-4 rounded-lg hover:bg-gray-50 transition"
        >
          📱 Pay with UPI (Demo)
        </button>

        <button
          onClick={handleCOD}
          className="w-full bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition"
        >
          💵 Cash on Delivery
        </button>
      </div>

      {/* Fake Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-xl text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-lg font-semibold">Processing Payment...</p>
            <p className="text-sm text-gray-500 mt-1">
              Please do not refresh
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
