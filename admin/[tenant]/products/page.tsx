import Image from "next/image";

interface ProductProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductProps) {
  // MAIN PRODUCT
  const product = {
    id: params.id,
    name: "Men's Classic Shirt",
    type: "Shirt",
    price: 1299,
    description:
      "Premium cotton slim-fit shirt designed for comfort and durability, suitable for stylish everyday wear.",
    image: "/Frame1.png",
  };

  // RELATED PRODUCTS (10 items)
  const relatedProducts = [
    {
      id: 1,
      name: "Blue Shirt",
      type: "Shirt",
      price: 999,
      description:
        "Soft cotton blue casual shirt offering comfort and a modern daily wear look.",
      image: "/Frame1.png",
    },
    {
      id: 2,
      name: "Black Hoodie",
      type: "Hoodie",
      price: 1499,
      description:
        "Warm winter hoodie with a perfect fit and comfortable soft fabric.",
      image: "/Frame1.png",
    },
    {
      id: 3,
      name: "White T-Shirt",
      type: "T-Shirt",
      price: 599,
      description:
        "Premium lightweight white tee made from breathable cotton fabric.",
      image: "/Frame1.png",
    },
    {
      id: 4,
      name: "Denim Jacket",
      type: "Jacket",
      price: 1999,
      description:
        "Durable denim jacket ideal for layering and everyday fashion.",
      image: "/Frame1.png",
    },
    {
      id: 5,
      name: "Sports Cap",
      type: "Cap",
      price: 399,
      description:
        "Breathable lightweight cap with an adjustable strap for a perfect fit.",
      image: "/Frame1.png",
    },
    {
      id: 6,
      name: "Formal Shirt",
      type: "Shirt",
      price: 1199,
      description:
        "Smooth-fabric formal shirt designed for office comfort and style.",
      image: "/Frame1.png",
    },
    {
      id: 7,
      name: "Grey Trousers",
      type: "Trousers",
      price: 1299,
      description:
        "Slim-fit stretchable trousers offering comfort and a neat look.",
      image: "/Frame1.png",
    },
    {
      id: 8,
      name: "Winter Sweater",
      type: "Sweater",
      price: 1799,
      description:
        "Warm woolen sweater designed for comfort in cold weather.",
      image: "/Frame 4.png",
    },
    {
      id: 9,
      name: "Round Neck Tee",
      type: "T-Shirt",
      price: 699,
      description:
        "Soft breathable round-neck tee suitable for daily wear.",
      image: "/Frame10.jpg",
    },
    {
      id: 10,
      name: "Daily Wear Shirt",
      type: "Shirt",
      price: 899,
      description:
        "Comfortable daily wear shirt offering durability and style.",
      image: "/Frame1.png",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* MAIN PRODUCT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={300}
            className="rounded-xl object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-black mb-2">{product.name}</h1>
          <p className="text-gray-500 text-sm mb-3">{product.type}</p>
          <p className="text-gray-700 mb-4 leading-relaxed">{product.description}</p>

          <p className="text-green-600 font-extrabold text-2xl mb-4">
            ₹{product.price}
          </p>

          {/* <button className="bg-black text-white px-6 py-3 rounded-lg w-fit hover:bg-gray-800 transition">
            Add to Cart
          </button> */}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <h2 className="text-2xl font-bold mt-12 mb-6">Related Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

       {relatedProducts.map((item) => (
  <div
    key={item.id}
    className="border rounded-xl p-4 flex gap-4 shadow-sm hover:shadow-md transition relative"
  >
    {/* IMAGE */}
    <div className="relative">
      <Image
        src={item.image}
        alt={item.name}
        width={180}
        height={180}
        className="rounded-lg object-cover"
      />

      {/* + ICON → RIGHT SIDE OF IMAGE */}
      <button
        className="absolute ml-27 transform -translate-y-1/2 
        bg-yellow-400 text-black w-9 h-9 rounded-full flex items-center justify-center 
        hover:bg-yellow-500 transition text-xl shadow"
      >
        +
      </button>
    </div>

    {/* DETAILS */}
    <div className="flex flex-col justify-center w-full">
      <h3 className="text-2xl font-bold text-center text-black">
        {item.name}
      </h3>

      <p className="text-lg text-gray-600 text-center">{item.type}</p>

      <p className="text-gray-600 text-sm text-center mt-2">{item.description}</p>

      <p className="text-green-600 font-bold text-2xl mt-3 text-center">
        ₹{item.price}
      </p>
    </div>
  </div>
))}

      </div>
    </div>
  );
}
