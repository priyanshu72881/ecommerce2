"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function ThemeEditor({ onSaveAction }: { onSaveAction?: () => void }) {
  const router = useRouter();
  const params = useParams();
  const tenantSlugRaw = params?.tenant;
  const tenantSlug = Array.isArray(tenantSlugRaw) ? tenantSlugRaw[0] : tenantSlugRaw || '';
  const [logo, setLogo] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_logo") || "/logo.png" : "/logo.png"
  );
  const [companyName, setCompanyName] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_name") || "My Company" : "My Company"
  );

  const [primary, setPrimary] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_primary") || "#3B82F6" : "#3B82F6"
  );
  const [secondary, setSecondary] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_secondary") || "#FACC15" : "#FACC15"
  );
  const [accent, setAccent] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_accent") || "#10B981" : "#10B981"
  );
  const [background, setBackground] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_background") || "#FFFFFF" : "#FFFFFF"
  );
  const [font, setFont] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_font") || "Inter" : "Inter"
  );
  const [shopCardSize, setShopCardSize] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_card_shop") || "medium" : "medium"
  );
  const [homeCardSize, setHomeCardSize] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_card_home") || "medium" : "medium"
  );
  const [blogCardSize, setBlogCardSize] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("store_card_blog") || "medium" : "medium"
  );

  const handleLogoUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        setLogo(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  // Persist theme immediately
  useEffect(() => {
    try {
      localStorage.setItem("store_logo", logo);
      localStorage.setItem("store_name", companyName);
      localStorage.setItem("store_primary", primary);
      localStorage.setItem("store_secondary", secondary);
      localStorage.setItem("store_accent", accent);
      localStorage.setItem("store_background", background || "#FFFFFF");
      localStorage.setItem("store_font", font);
      localStorage.setItem("store_card_shop", shopCardSize);
      localStorage.setItem("store_card_home", homeCardSize);
      localStorage.setItem("store_card_blog", blogCardSize);

      document.documentElement.style.setProperty("--store-primary", primary);
      document.documentElement.style.setProperty("--store-secondary", secondary);
      document.documentElement.style.setProperty("--store-accent", accent);
      document.documentElement.style.setProperty("--store-background", background || "#FFFFFF");
      document.documentElement.style.setProperty("--store-font", font);
      document.documentElement.style.setProperty('--store-product-card-width', (shopCardSize === 'small' ? '200px' : shopCardSize === 'large' ? '288px' : '245px'));
      document.documentElement.style.setProperty('--store-product-card-height', '300px');
      // home sizes
      document.documentElement.style.setProperty('--store-home-card-width', (homeCardSize === 'small' ? '250px' : homeCardSize === 'large' ? '350px' : '300px'));
      document.documentElement.style.setProperty('--store-home-card-height', (homeCardSize === 'small' ? '250px' : homeCardSize === 'large' ? '350px' : '300px'));

      // blog sizes
      document.documentElement.style.setProperty('--store-blog-card-width', (blogCardSize === 'small' ? '400px' : blogCardSize === 'large' ? '500px' : '450px'));
      document.documentElement.style.setProperty('--store-blog-card-height', '300px');

      // notify ThemeProvider
      window.dispatchEvent(new Event("theme-change"));
    } catch (e) {
      // ignore
    }
  }, [logo, companyName, primary, secondary, accent, background, font, shopCardSize]);

  const handleSave = () => {
    try {
      localStorage.setItem("store_setup_completed", "true");
      // Set a cookie so the server (middleware) can detect setup completion on next requests
        document.cookie = `store_setup_completed=true; path=/; max-age=${60 * 60 * 24 * 365}`; 
        // allow a one-time visit to '/', middleware will clear this cookie on first request to root
        document.cookie = 'allow_root=1; path=/; max-age=10';
    } catch (e) {}
    // persist to server for the tenant
    (async () => {
      try {
        const payload = {
          logoUrl: logo,
          name: companyName,
          primaryColor: primary,
          secondaryColor: secondary,
          accentColor: accent,
          backgroundColor: background,
          font,
          cardSizes: {
            shop: shopCardSize,
            home: homeCardSize,
            blog: blogCardSize,
          },
          setupCompleted: true,
          slug: tenantSlug,
        } as any;
        try {
          await fetch(`/api/tenant?slug=${encodeURIComponent(tenantSlug)}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
        } catch (e) {
          // continue if server unable to persist
          console.warn('ThemeEditor: failed persist to server', e);
        }
      } catch (e) { }
      if (onSaveAction) onSaveAction();
      else router.push('/');
    })();
  };

  const handleResetSetup = () => {
    try {
      localStorage.removeItem("store_setup_completed");
      // Clear cookie
      document.cookie = "store_setup_completed=; path=/; max-age=0";
      window.dispatchEvent(new Event('theme-change')); // notify other tabs
      alert('Setup has been reset. Reloading the home will show the setup gate.');
    } catch (e) {}
  };

  return (
    <div className="min-h-screen w-full p-4 sm:p-6" style={{ fontFamily: "var(--store-font, Inter)", background: "var(--store-background, #ffffff)" }}>
      <h1 className="text-2xl font-bold mb-6">Store Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded-lg shadow">
          <label className="block mb-2">Logo</label>
          <img src={logo} className="h-20 w-20 object-contain mb-4 rounded" />
          <input type="file" onChange={handleLogoUpload} />
          <div className="mt-4">
            <label className="block mb-2">Company Name</label>
            <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full p-2 rounded border" />
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <label className="block mb-2">Colors</label>
          <div className="flex gap-2 flex-wrap">
            <input type="color" value={primary} onChange={(e) => setPrimary(e.target.value)} className="w-12 h-12" />
            <input type="color" value={secondary} onChange={(e) => setSecondary(e.target.value)} className="w-12 h-12" />
            <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="w-12 h-12" />
            <input type="color" value={background} onChange={(e) => setBackground(e.target.value)} className="w-12 h-12" />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <button onClick={handleSave} className="w-full sm:w-auto px-6 py-2 rounded text-white text-center" style={{ background: primary }}>
          Save and Continue
        </button>
        <button onClick={handleResetSetup} className="w-full sm:w-auto px-4 py-2 rounded bg-gray-100 text-gray-700">
          Reset Setup
        </button>
      </div>

      {/* Card size settings */}
      <div className="mt-8 p-4 bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Card Sizes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h3 className="font-medium mb-2">Home cards</h3>
            <div className="flex gap-2">
              {['small', 'medium', 'large'].map((size) => (
                <button key={size} onClick={() => setHomeCardSize(size)}
                  className={`px-3 py-2 border rounded ${homeCardSize === size ? 'bg-green-600 text-white' : 'bg-white text-gray-700'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-medium mb-2">Shop product cards</h3>
            <div className="flex gap-2">
              {['small', 'medium', 'large'].map((size) => (
                <button key={size} onClick={() => setShopCardSize(size)}
                  className={`px-3 py-2 border rounded ${shopCardSize === size ? 'bg-green-600 text-white' : 'bg-white text-gray-700'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-medium mb-2">Blog post cards</h3>
            <div className="flex gap-2">
              {['small', 'medium', 'large'].map((size) => (
                <button key={size} onClick={() => setBlogCardSize(size)}
                  className={`px-3 py-2 border rounded ${blogCardSize === size ? 'bg-green-600 text-white' : 'bg-white text-gray-700'}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
