import CategoryProducts from "@/components/CategoryProducts";
import { getTenantBySlug } from "@/lib/getTenant";

export default async function CategoryPage({ params }: any) {
  const { slug, tenant } = params;
  const tenantData = await getTenantBySlug(tenant);
  const tenantId = tenantData?._id;

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold capitalize text-gray-800">
        {slug.replace("-", " ")} Category
      </h1>

      <CategoryProducts category={slug} tenant={tenantId} />
    </div>
  );
}
