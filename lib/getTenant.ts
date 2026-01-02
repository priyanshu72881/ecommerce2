import { Tenant } from "@/models/tenant";
import { connectDB } from "./db";

export async function getTenantBySlug(slug: string) {
  try {
    await connectDB();
    const tenant = await Tenant.findOne({ slug });
    if (tenant) return tenant;
    // If not found, return a mock tenant for dev
    if (process.env.NODE_ENV === "development") {
      return {
        name: slug ? String(slug).charAt(0).toUpperCase() + String(slug).slice(1) : "Demo Tenant",
        slug: slug || "demo",
        primaryColor: "#3B82F6",
        secondaryColor: "#FACC15",
        accentColor: "#10B981",
        backgroundColor: "#FFFFFF",
        font: "Inter",
        logoUrl: "/next.svg",
        cardSizes: {
          home: "medium",
          shop: "medium",
          blog: "medium",
        },
      } as any;
    }
    return null;
  } catch (err) {
    console.error("getTenantBySlug - DB connect failed:", err);
    // Development fallback: return a mock tenant so the UI can render
    if (process.env.NODE_ENV === "development") {
      return {
        name: slug ? String(slug).charAt(0).toUpperCase() + String(slug).slice(1) : "Demo Tenant",
        slug: slug || "demo",
        primaryColor: "#3B82F6",
        secondaryColor: "#FACC15",
        accentColor: "#10B981",
        backgroundColor: "#FFFFFF",
        font: "Inter",
        logoUrl: "/next.svg",
        cardSizes: {
          home: "medium",
          shop: "medium",
          blog: "medium",
        },
      } as any;
    }
    // Re-throw in production so failures are visible
    throw err;
  }
}
