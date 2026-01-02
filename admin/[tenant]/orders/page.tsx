import OrdersManager from "@/components/admin/OrdersManager";

export default async function OrdersPage({ params }: { params: any }) {
  const resolvedParams = await params;
  const tenantSlug = resolvedParams?.tenant;

  return (
    <div className="p-0">
      <OrdersManager tenantSlug={tenantSlug} />
    </div>
  );
}
