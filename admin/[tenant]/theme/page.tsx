"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useTheme } from "../../../../components/ThemeContext";

export default function SettingsPage() {
  const router = useRouter();
  const params = useParams();

  const tenantSlugRaw = params?.tenant;
  const tenantSlug =
    Array.isArray(tenantSlugRaw) ? tenantSlugRaw[0] : tenantSlugRaw || "";

  const {
    themeColors,
    font,
    logo,
    storeName,
    homeCardSize,
    shopCardSize,
    blogCardSize,
    setThemeColors,
    setFont,
    setLogo,
    setStoreName,
    setHomeCardSize,
    setShopCardSize,
    setBlogCardSize,
  } = useTheme();

  // ================= LOCAL STATE =================
  const [localLogo, setLocalLogo] = useState(logo);
  const [localCompanyName, setLocalCompanyName] = useState(storeName);
  const [localPrimary, setLocalPrimary] = useState(themeColors.primary);
  const [localSecondary, setLocalSecondary] = useState(themeColors.secondary);
  const [localAccent, setLocalAccent] = useState(themeColors.accent);
  const [localBackground, setLocalBackground] = useState(themeColors.background);
  const [localFont, setLocalFont] = useState(font);
  const [localHomeCardSize, setLocalHomeCardSize] = useState(homeCardSize);
  const [localShopCardSize, setLocalShopCardSize] = useState(shopCardSize);
  const [localBlogCardSize, setLocalBlogCardSize] = useState(blogCardSize);

  const sizes = ["small", "medium", "large"] as const;

  // ================= SYNC CONTEXT → LOCAL =================
  useEffect(() => {
    setLocalLogo(logo);
    setLocalCompanyName(storeName);
    setLocalPrimary(themeColors.primary);
    setLocalSecondary(themeColors.secondary);
    setLocalAccent(themeColors.accent);
    setLocalBackground(themeColors.background);
    setLocalFont(font);
    setLocalHomeCardSize(homeCardSize);
    setLocalShopCardSize(shopCardSize);
    setLocalBlogCardSize(blogCardSize);
  }, [
    logo,
    storeName,
    themeColors,
    font,
    homeCardSize,
    shopCardSize,
    blogCardSize,
  ]);

  // ================= LOGO UPLOAD =================
  const handleLogoUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setLocalLogo(dataUrl);
      setLogo(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  // ================= SAVE HANDLER =================
  const handleSave = async () => {
    // Update Theme Context
    setThemeColors({
      primary: localPrimary,
      secondary: localSecondary,
      accent: localAccent,
      background: localBackground,
    });
    setFont(localFont);
    setLogo(localLogo);
    setStoreName(localCompanyName);
    setHomeCardSize(localHomeCardSize);
    setShopCardSize(localShopCardSize);
    setBlogCardSize(localBlogCardSize);

    // ✅ IMPORTANT: AdminSidebar ke liye
    localStorage.setItem("store_logo", localLogo);
    localStorage.setItem("store_name", localCompanyName);
    localStorage.setItem("store_setup_completed", "true");

    // ✅ Sidebar ko instantly notify karo
    window.dispatchEvent(new Event("theme-change"));

    // Save to backend
    try {
      await fetch(`/api/tenant?slug=${tenantSlug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          logoUrl: localLogo,
          name: localCompanyName,
          primaryColor: localPrimary,
          secondaryColor: localSecondary,
          accentColor: localAccent,
          backgroundColor: localBackground,
          font: localFont,
          cardSizes: {
            home: localHomeCardSize,
            shop: localShopCardSize,
            blog: localBlogCardSize,
          },
        }),
      });
    } catch (e) {
      console.warn("Save failed", e);
    }

    alert("Theme Saved Successfully!");
    router.push("/popularproduct");
  };

  // ================= CARD PREVIEW SIZES =================
  const homeSizes = {
    small: "w-40 h-40",
    medium: "w-52 h-52",
    large: "w-64 h-64",
  };

  const shopSizes = {
    small: "w-36 h-56",
    medium: "w-44 h-56",
    large: "w-56 h-56",
  };

  const blogSizes = {
    small: "w-60 h-44",
    medium: "w-72 h-44",
    large: "w-80 h-44",
  };

  // ================= UI =================
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-4xl font-bold mb-8">Store Theme Settings</h1>

      <div className="max-w-4xl mx-auto space-y-10 bg-white p-10 rounded-3xl shadow-xl border">

        {/* BRANDING */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Branding</h2>

          <div className="flex items-center gap-6">
            <img
              src={localLogo}
              className="w-24 h-24 rounded-xl border object-cover"
            />
            <input type="file" accept="image/*" onChange={handleLogoUpload} />
          </div>

          <input
            className="w-full mt-4 p-3 border rounded-xl"
            value={localCompanyName}
            onChange={(e) => setLocalCompanyName(e.target.value)}
            placeholder="Store Name"
          />
        </div>

        {/* COLORS */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Theme Colors</h2>
          <div className="grid grid-cols-2 gap-6">
            {[
              ["Primary", localPrimary, setLocalPrimary],
              ["Secondary", localSecondary, setLocalSecondary],
              ["Accent", localAccent, setLocalAccent],
              ["Background", localBackground, setLocalBackground],
            ].map(([label, value, setter]: any) => (
              <div key={label}>
                <label className="font-semibold">{label}</label>
                <input
                  type="color"
                  value={value}
                  onChange={(e) => setter(e.target.value)}
                  className="w-full h-12 mt-2"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CARD SIZE SETTINGS */}
        {[
          ["Home", localHomeCardSize, setLocalHomeCardSize, homeSizes],
          ["Shop", localShopCardSize, setLocalShopCardSize, shopSizes],
          ["Blog", localBlogCardSize, setLocalBlogCardSize, blogSizes],
        ].map(([title, size, setSize, sizeMap]: any) => (
          <div key={title}>
            <h2 className="text-2xl font-semibold mb-4">{title} Card Size</h2>

            <div className="grid grid-cols-3 gap-4">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`p-3 rounded-xl border font-semibold ${
                    size === s ? "bg-green-600 text-white" : ""
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="mt-4 border p-4 rounded-xl w-fit">
              <div className={`bg-gray-200 rounded-xl ${sizeMap[size]}`} />
            </div>
          </div>
        ))}

        {/* SAVE */}
        <button
          onClick={handleSave}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg"
        >
          Save Theme & Continue
        </button>
      </div>
    </div>
  );
}
