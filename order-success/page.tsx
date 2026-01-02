"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        
        {/* ICON */}
        <div className="flex justify-center mb-4">
          <CheckCircle size={80} className="text-green-600" />
        </div>

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Payment Successful 🎉
        </h1>

        {/* SUBTEXT */}
        <p className="text-gray-600 mb-6">
          Thank you for your order. Your payment has been processed successfully.
        </p>

        {/* ORDER INFO */}
        <div className="bg-gray-100 rounded-xl p-4 mb-6 text-left text-sm">
          <p className="flex justify-between">
            <span className="text-gray-500">Order Status</span>
            <span className="font-semibold text-green-600">Confirmed</span>
          </p>
          <p className="flex justify-between mt-2">
            <span className="text-gray-500">Payment Method</span>
            <span className="font-semibold">Online</span>
          </p>
          <p className="flex justify-between mt-2">
            <span className="text-gray-500">Estimated Delivery</span>
            <span className="font-semibold">3–5 Days</span>
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col gap-3">
          <Link
            href="/order"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
          >
            View Order Summary
          </Link>

          <Link
            href="/"
            className="w-full border border-gray-300 py-3 rounded-xl font-semibold text-gray-700 hover:bg-gray-100"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
