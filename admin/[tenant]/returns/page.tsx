"use client";

import { useEffect, useState } from "react";

interface ReturnItem {
  productId: string;
  quantity: number;
}

interface ReturnOrder {
  _id: string;
  reason: string;
  status: "requested" | "approved" | "rejected" | "completed";
  items: ReturnItem[];
  createdAt: string;
}

export default function ReturnOrdersPage() {
  const [returns, setReturns] = useState<ReturnOrder[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch return orders
  const fetchReturns = async () => {
    try {
      const res = await fetch("/api/returns");
      const data = await res.json();
      setReturns(data.returnOrders);
    } catch (err) {
      console.error("Failed to fetch return orders", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Update status
  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/returns", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      const data = await res.json();

      if (data.success) {
        setReturns((prev) =>
          prev.map((item) =>
            item._id === id ? data.returnOrder : item
          )
        );
      }
    } catch (err) {
      console.error("Status update failed", err);
    }
  };

  useEffect(() => {
    fetchReturns();
  }, []);

  if (loading) {
    return <p className="p-6 text-lg">Loading return requests...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Return Requests
      </h1>

      {returns.length === 0 ? (
        <p className="text-gray-600">No return requests found.</p>
      ) : (
        <div className="space-y-5">
          {returns.map((item) => (
            <div
              key={item._id}
              className="border rounded-xl p-4 shadow-md bg-white"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-700 font-medium">
                    Reason:
                    <span className="ml-2 text-gray-900">
                      {item.reason}
                    </span>
                  </p>

                  <p className="text-gray-600 mt-1">
                    Requested on:
                    <span className="ml-2">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </p>

                  <p className="mt-2 font-semibold">
                    Items:
                  </p>

                  <ul className="list-disc ml-6 text-gray-700">
                    {item.items.map((i, idx) => (
                      <li key={idx}>
                        Product ID: {i.productId} | Qty: {i.quantity}
                      </li>
                    ))}
                  </ul>

                  <p
                    className={`mt-3 font-semibold ${
                      item.status === "requested"
                        ? "text-yellow-600"
                        : item.status === "approved"
                        ? "text-green-600"
                        : item.status === "rejected"
                        ? "text-red-600"
                        : "text-blue-600"
                    }`}
                  >
                    Status:{" "}
                    {item.status.charAt(0).toUpperCase() +
                      item.status.slice(1)}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  {item.status === "requested" && (
                    <>
                      <button
                        onClick={() =>
                          updateStatus(item._id, "approved")
                        }
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(item._id, "rejected")
                        }
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {item.status === "approved" && (
                    <button
                      onClick={() =>
                        updateStatus(item._id, "completed")
                      }
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
