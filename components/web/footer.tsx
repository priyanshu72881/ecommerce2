"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ background: 'var(--store-background, #f8fafc)' }}>
      {/* ----- TOP BANNER BOX ----- */}
      <div className="max-w-[1250px] mx-auto px-4">
        <div className="rounded-2xl p-8 flex flex-col lg:flex-row items-center gap-6 relative overflow-hidden footer-primary">
          {/* Content */}
          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--store-primary, #16a34a)' }}>
              Stay home & get your daily <br /> needs from our shop
            </h2>
            <p className="text-primary-light">
              Start Your Daily Shopping with <span className="font-semibold text-primary-light">Nest Mart</span>
            </p>

            {/* Email Subscribe */}
            <div className="flex w-full max-w-[350px]">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 rounded-l-md outline-none text-black"
                style={{ borderColor: 'var(--store-border, #d1d5db)' }}
              />
              <button className="px-5 rounded-r-md btn-primary" style={{ color: 'var(--store-active-text, #fff)', borderColor: 'var(--store-active-text, #fff)' }}>
                Subscribe
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1">
            <Image
              src="/alt.png" // 👉 change to your image path
              width={450}
              height={350}
              alt="Delivery Banner"
              className="object-contain w-full"
            />
          </div>
        </div>

        {/* ------ Feature Icons Row ------ */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-5 mt-10">
          {[
            { title: "Best price & offers", text: "Orders $50 or more", icon: "/icons/i1.png" },
            { title: "Free delivery", text: "24/7 amazing services", icon: "/icons/i2.png" },
            { title: "Great daily deal", text: "When you sign up", icon: "/icons/i3.png" },
            { title: "Wide assortment", text: "Mega Discounts", icon: "/icons/i4.png" },
            { title: "Easy returns", text: "Within 30 days", icon: "/icons/i5.png" },
          ].map((item, i) => (
            <div key={i} className="text-center border rounded-xl p-4 hover:shadow-md transition bg-white">
              <Image src={item.icon} width={45} height={45} alt="icon" className="mx-auto mb-2" />
              <h4 className="font-semibold" style={{ color: 'var(--store-primary, #16a34a)' }}>{item.title}</h4>
              <p className="text-sm text-gray-500">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ------ FOOTER MAIN SECTION ------- */}
      <div className="border-t mt-14 pt-10 pb-12">
        <div className="max-w-[1250px] mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-sm">
          
          {/* Logo + Info */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-primary">Nest</h3>
            <p className="text-gray-600">Awesome grocery store template</p>
            <p className="text-gray-600">Address: 5171 W Campbell Ave, Kent, USA</p>
            <p className="text-gray-600">Email: nest@gmail.com</p>
            <p className="text-gray-600">Hours: 10:00 - 18:00</p>
          </div>

          {/* Columns */}
          {[
            { title: "Company", links: ["About Us", "Delivery Info", "Privacy Policy", "Contact Us", "Support"] },
            { title: "Account", links: ["Sign In", "View Cart", "My Wishlist", "Track My Order", "Shipping"] },
            { title: "Corporate", links: ["Become a Vendor", "Affiliate Program", "Farm Business", "Our Suppliers", "Promotions"] },
            { title: "Popular", links: ["Milk & Flavoured", "Butter", "Egg Substitutes", "Sour Cream", "Tea & Kombucha"] },
          ].map((col, idx) => (
            <div key={idx}>
              <h4 className="font-semibold mb-3" style={{ color: 'var(--store-primary, #16a34a)' }}>{col.title}</h4>
              <ul className="space-y-2 text-gray-600">
                {col.links.map((link, i) => (
                  <li key={i} className="cursor-pointer">{link}</li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>
    </footer>
  );
}
