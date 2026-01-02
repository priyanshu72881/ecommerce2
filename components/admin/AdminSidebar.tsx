"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar({ tenant }: any) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [logo, setLogo] = React.useState(() => (typeof window !== 'undefined' ? localStorage.getItem('store_logo') || '/logo.png' : '/logo.png'));
  const [storeName, setStoreName] = React.useState(() => (typeof window !== 'undefined' ? localStorage.getItem('store_name') || tenant.name : tenant.name));

  React.useEffect(() => {
    const onUpdate = () => {
      setLogo(localStorage.getItem('store_logo') || '/logo.png');
      setStoreName(localStorage.getItem('store_name') || tenant.name);
    };
    window.addEventListener('storage', onUpdate);
    window.addEventListener('theme-change', onUpdate as EventListener);
    return () => {
      window.removeEventListener('storage', onUpdate);
      window.removeEventListener('theme-change', onUpdate as EventListener);
    };
  }, [tenant.name]);

  const menu = [
    { label: "Dashboard", href: `/admin/${tenant.slug}` },
    { label: "Products", href: `/admin/${tenant.slug}/products` },
    { label: "Categories", href: `/admin/${tenant.slug}/categories` },
    { label: "Orders", href: `/admin/${tenant.slug}/orders` },
    { label: "Theme", href: `/admin/${tenant.slug}/theme` },
    { label: "Returns", href: `/admin/${tenant.slug}/returns` },
    { label: "Settings", href: `/admin/${tenant.slug}/settings` },
  ];

  // Desktop sidebar + mobile header + slide-over menu
  return (
    <>
      {/* Desktop / tablet sidebar */}
      <aside
        className="hidden md:block w-64 shadow-lg border-r border-gray-200 p-6"
        style={{
          background: "var(--store-card-background, #ffffff)",
          fontFamily: "var(--store-font, Inter)",
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <img src={logo} className="h-10 w-10 object-contain rounded" />
          <div>
            <div className="text-base font-semibold" style={{ color: 'var(--store-primary, #111827)' }}>{storeName}</div>
            <div className="text-xs text-gray-500">Admin</div>
          </div>
        </div>

        <nav className="space-y-4">
          {menu.map((item) => {
            const active = pathname === item.href;
            const baseClasses = "block px-4 py-2 rounded-lg text-sm font-medium transition";
            const activeStyle: any = active
              ? { background: "var(--store-primary, #3B82F6)", color: "#ffffff" }
              : { color: "var(--store-text, #374151)" };

            return (
              <Link key={item.href} href={item.href} className={baseClasses} style={activeStyle}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile header (visible on small screens) */}
      <div className="md:hidden w-full flex items-center justify-between p-4 border-b" style={{ background: "var(--store-card-background, #ffffff)" }}>
        <div className="flex items-center gap-3">
          <img src={logo} className="h-8 w-8 object-contain rounded" />
          <div>
            <div className="text-lg font-semibold" style={{ color: "var(--store-primary, #111827)" }}>{storeName}</div>
            <div className="text-xs text-gray-500">Store admin</div>
          </div>
        </div>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-2 rounded bg-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile slide-over menu */}
      {open && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6 shadow-lg overflow-y-auto" style={{ fontFamily: "var(--store-font, Inter)" }}>
            <div className="flex items-center justify-between mb-6">
              <div className="font-bold text-lg" style={{ color: "var(--store-primary, #111827)" }}>{storeName} Admin</div>
              <button onClick={() => setOpen(false)} className="p-1 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="space-y-3">
              {menu.map((item) => {
                const active = pathname === item.href;
                const baseClasses = "block px-3 py-2 rounded text-sm font-medium transition";
                const activeStyle: any = active
                  ? { background: "var(--store-primary, #3B82F6)", color: "#ffffff" }
                  : { color: "var(--store-text, #374151)" };

                return (
                  <Link key={item.href} href={item.href} className={baseClasses} style={activeStyle} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
