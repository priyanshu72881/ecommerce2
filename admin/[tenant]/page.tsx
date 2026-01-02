"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useTheme } from "../../../components/ThemeContext";

interface Order {
  id: string;
  tenantSlug: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    qty: number;
    image: string;
  }>;
  totalAmount: number;
  totalProducts: number;
  createdAt: string;
}

export default function DashboardPage() {
  const params = useParams();
  const tenantSlug = params.tenant as string;

  const { themeColors, font, logo, storeName } = useTheme();

  const theme = {
    logo,
    primary: themeColors.primary,
    secondary: themeColors.secondary,
    accent: themeColors.accent,
    background: themeColors.background,
    font,
    name: storeName,
  };

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/orders");
        if (response.ok) {
          const allOrders: Order[] = await response.json();
          const tenantOrders = allOrders.filter(order => order.tenantSlug === tenantSlug);
          setOrders(tenantOrders);
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [tenantSlug]);

  const totalProducts = orders.reduce((sum, order) => sum + order.totalProducts, 0);
  const totalOrders = orders.length;
  const returnRequests = 0; // Placeholder for return requests count

  return (
    <div
      className="p-4 sm:p-10 min-h-screen"
      style={{
        background: theme.background,
        fontFamily: theme.font,
      }}
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-10">
        <img
          src={theme.logo}
          className="h-10 w-10 sm:h-14 sm:w-14 rounded-xl shadow"
          alt="logo"
        />
        <h1
          className="text-2xl sm:text-4xl font-bold"
          style={{ color: theme.primary }}
        >
          {theme.name}
        </h1>
      </div>

      {/* DASHBOARD BOXES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
        <div
          className="p-6 sm:p-10 bg-white shadow rounded-3xl border"
          style={{ borderColor: theme.primary }}
        >
          <h2
            className="font-bold text-lg sm:text-xl mb-2"
            style={{ color: theme.primary }}
          >
            Total Products
          </h2>
          <p className="text-2xl sm:text-3xl font-bold">{loading ? "..." : totalProducts}</p>
        </div>

        <div
          className="p-6 sm:p-10 bg-white shadow rounded-3xl border"
          style={{ borderColor: theme.secondary }}
        >
          <h2
            className="font-bold text-lg sm:text-xl mb-2"
            style={{ color: theme.secondary }}
          >
            Total Orders
          </h2>
          <p className="text-2xl sm:text-3xl font-bold">{loading ? "..." : totalOrders}</p>
        </div>

        <div
          className="p-6 sm:p-10 bg-white shadow rounded-3xl border"
          style={{ borderColor: theme.accent }}
        >
          <h2
            className="font-bold text-lg sm:text-xl mb-2"
            style={{ color: theme.accent }}
          >
            Return Requests
          </h2>
          <p className="text-2xl sm:text-3xl font-bold">{loading ? "..." : returnRequests}</p>
        </div>
      </div>
    </div>
  );
}
