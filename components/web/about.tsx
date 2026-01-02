"use client";
import Image from "next/image";

export default function About() {
  return (
    <div id="about" className="bg-[#f6fbfb] text-[#16323f] font-inter" style={{ background: 'var(--store-background, #f6fbfb)' }}>
      {/* Container */}
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* 🔥 HERO SECTION  */}
        <div className="bg-white rounded-xl shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Image
              src="/106.png"
              width={600}
              height={550}
              alt="Chef preparing vegetables"
              className="rounded-lg w-full h-[350px] object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-3 text-[#16464e]">Welcome to Nest</h1>
            <p className="text-gray-600 leading-relaxed">
              We provide high-quality groceries with best prices, fast delivery and 
              trusted products to ensure customer satisfaction. Our goal is to make 
              fresh grocery shopping easier and more affordable for everyone.
            </p>

            {/* Small Images */}
            <div className="flex gap-3 mt-4">
              <Image src="/p6.jpg" width={200} height={100} alt="img" className="rounded-md w-full h-[90px] object-cover" />
              <Image src="/p7.jpg" width={200} height={100} alt="img" className="rounded-md w-full h-[90px] object-cover" />
              <Image src="/p8.jpg" width={200} height={100} alt="img" className="rounded-md w-full h-[90px] object-cover" />
            </div>
          </div>
        </div>

        {/* 🧩 WHAT WE PROVIDE */}
        <div className="mt-12">
          <h2 className="text-center text-2xl font-bold text-[#16464e]">What We Provide?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-6">

            {[
              { title: "Best Prices & Offers", desc: "Get affordable groceries everyday." },
              { title: "Wide Assortment", desc: "Choose from thousands of products." },
              { title: "Free Delivery", desc: "Fast delivery to your doorstep." },
              { title: "Easy Returns", desc: "Hassle-free returns & refunds." },
              { title: "100% Satisfaction", desc: "Quality checked guaranteed items." },
              { title: "Great Daily Deals", desc: "Special offer everyday for you." },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-gray-100 p-5 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="font-bold text-lg text-[#27b89f]">{item.title}</div>
                <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 🛒 PARTNER SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          <Image src="/5.png" width={600} height={450} alt="Team" className="rounded-xl w-full h-[350px] object-cover" />
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-[#16464e] mb-2">Your Partner for e-commerce grocery solution</h3>
            <p className="text-gray-600 leading-relaxed">
              We work with trusted suppliers to deliver the highest quality
              products and best shopping experience. From fresh farm veggies
              to packed foods, we ensure timely delivery with premium service.
            </p>
          </div>
        </div>

        {/* 📌 STATS */}
        <div className="bg-[#16464e] text-white rounded-xl text-center py-8 mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
          {["Orders every day", "Happy clients", "Team members", "Products sold"].map((x, i) => (
            <div key={i}>
              <h1 className="text-3xl font-bold">0+</h1>
              <p className="text-sm opacity-80">{x}</p>
            </div>
          ))}
        </div>

        {/* 🧑‍💼 TEAM SECTION */}
        <div className="mt-14">
          <h2 className="text-center text-2xl font-bold text-[#16464e]">Meet Our Expert Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              { name: "Jasmin K.", role: "Marketing Manager", img: "/about/team1.jpg" },
              { name: "Kristin W.", role: "Nutrition Expert", img: "/about/team2.jpg" },
              { name: "Angela S.", role: "Product Specialist", img: "/about/team3.jpg" },
            ].map((m, i) => (
              <div key={i} className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition text-center">
                <Image src={m.img} width={300} height={300} className="rounded-lg w-full h-[260px] object-cover" alt={m.name} />
                <h3 className="font-bold text-lg mt-4">{m.name}</h3>
                <p className="text-gray-500 text-sm">{m.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
