// apps/web/app/categories/page.tsx

import PopularProducts from "@/components/web/PopularProducts";

export default function CategoriesMainPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-4">
        {/* PAGE TITLE */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          All Categories
        </h1>

        {/* YOUR Popular Products Section */}
        <PopularProducts />
      </div>
    </main>
  );
}
import Link from "next/link";   