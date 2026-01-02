import Image from "next/image";

// Fetch Single Product
async function getProduct(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/product/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  return res.json();
}

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id);
  console.log(product);

  if (!product) {
    return (
      <div className="p-10 text-center text-red-500 text-xl">
        ❌ Product Not Found!
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* MAIN PRODUCT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={350}
            height={350}
            className="rounded-xl object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-black mb-2">
            {product.name}
          </h1>

          <p className="text-gray-500 text-sm mb-3">{product.type}</p>

          <p className="text-gray-700 mb-4 leading-relaxed">
            {product.description}
          </p>

          <p className="font-extrabold text-2xl mb-4" style={{ color: 'var(--store-primary, #16a34a)' }}>
            ₹{product.price}
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-lg w-fit hover:bg-gray-800 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
