"use client";
import React, { useEffect, useState } from "react";

type Order = {
  id: string;
  tenantSlug: string;
  items: any[];
  totalAmount: number;
  totalProducts: number;
  createdAt: string;
};

export default function OrdersManager({ tenantSlug }: { tenantSlug: string }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        const filteredOrders = data.filter((order: Order) => order.tenantSlug === tenantSlug);
        setOrders(filteredOrders);
      } else {
        setError('Failed to fetch orders');
      }
    } catch (e: any) {
      setError(e?.message || String(e));
    }
    setLoading(false);
  };

  useEffect(() => {
    if (tenantSlug) {
      fetchOrders();
    }
  }, [tenantSlug]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Orders for {tenantSlug}</h1>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      {loading && <div>Loading...</div>}

      {!loading && orders.length === 0 && <div>No orders found</div>}

      {!loading && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border p-4 rounded">
              <h3 className="font-bold">Order ID: {order.id}</h3>
              <p>Total Products: {order.totalProducts}</p>
              <p>Total Amount: ${order.totalAmount}</p>
              <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
              <div className="mt-2">
                <h4 className="font-semibold">Items:</h4>
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="ml-4 flex items-center gap-3">
                    <img src={item.image || '/placeholder.png'} alt={item.name} className="w-12 h-12 object-cover rounded" />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-600">${item.price} × {item.qty} = ${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
