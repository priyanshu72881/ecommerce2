"use client";

export default function AccountPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Account</h1>

      <ul className="space-y-4">
        <li>📦 My Orders</li>
        <li>❤️ Wishlist</li>
        <li>🚪 Logout</li>
      </ul>
    </div>
  );
}
