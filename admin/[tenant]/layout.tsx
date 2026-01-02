import AdminSidebar from "@/components/admin/AdminSidebar";
import { getTenantBySlug } from "@/lib/getTenant";

export default async function AdminLayout({ params, children }: any) {
  // `params` can be a Promise in the App Router — unwrap it first
  const resolvedParams = await params;
  const tenantSlug: string = resolvedParams?.tenant;

  if (!tenantSlug) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500 text-2xl">
        <div>
          <div>Invalid Tenant URL</div>
          <pre className="mt-4 text-sm text-gray-700">
            {JSON.stringify(resolvedParams, null, 2)}
          </pre>
        </div>
      </div>
    );
  }

  // Fetch tenant details from DB
  const tenantData = await getTenantBySlug(tenantSlug);

  if (!tenantData) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500 text-2xl">
        Tenant Not Found
      </div>
    );
  }

  const styleVars: any = {
    background: tenantData?.backgroundColor || "var(--store-background, #f3f4f6)",
    fontFamily: tenantData?.font || "var(--store-font, Inter)",
  };

  if (tenantData?.primaryColor) styleVars["--store-primary"] = tenantData.primaryColor;
  if (tenantData?.secondaryColor) styleVars["--store-secondary"] = tenantData.secondaryColor;
  if (tenantData?.accentColor) styleVars["--store-accent"] = tenantData.accentColor;
  if (tenantData?.backgroundColor) styleVars["--store-background"] = tenantData.backgroundColor;
  if (tenantData?.font) styleVars["--store-font"] = tenantData.font;
  if (tenantData?.logoUrl) styleVars["--store-logo"] = tenantData.logoUrl;

  // Map card size functions
  const mapSizeToProduct = (s?: string) => {
    if (s === "small") return { w: "200px", h: "300px" };
    if (s === "large") return { w: "288px", h: "300px" };
    return { w: "245px", h: "300px" };
  };

  const mapSizeToBlog = (s?: string) => {
    if (s === "small") return { w: "400px", h: "300px" };
    if (s === "large") return { w: "500px", h: "300px" };
    return { w: "450px", h: "300px" };
  };

  // Apply shop card sizes
  if (tenantData?.cardSizes?.shop) {
    const c = mapSizeToProduct(tenantData.cardSizes.shop);
    styleVars["--store-product-card-width"] = c.w;
    styleVars["--store-product-card-height"] = c.h;
  }

  // Apply blog card sizes
  if (tenantData?.cardSizes?.blog) {
    const b = mapSizeToBlog(tenantData.cardSizes.blog);
    styleVars["--store-blog-card-width"] = b.w;
    styleVars["--store-blog-card-height"] = b.h;
  }

  return (
    <div
      id="admin-root"
      className="min-h-screen flex flex-col md:flex-row"
      style={styleVars}
    >
      {/* Left Sidebar */}
      <AdminSidebar tenant={tenantData} />
      {/* Right side main content */}
      <main
        className="flex-1 p-6 md:p-8 overflow-y-auto shadow-inner md:rounded-l-3xl"
        style={{ background: "var(--store-background, #ffffff)" }}
      >
        {children}
      </main>
    </div>
  );
}
