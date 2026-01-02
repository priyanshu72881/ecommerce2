"use client";

import { useEffect } from "react";

export default function ThemeProviderClient() {
  useEffect(() => {
    const applyFromStorage = () => {
      try {
        const primary = localStorage.getItem("store_primary") || "#3B82F6";
        const secondary = localStorage.getItem("store_secondary") || "#FACC15";
        const accent = localStorage.getItem("store_accent") || "#10B981";
        const background = localStorage.getItem("store_background") || "#FFFFFF";
        const font = localStorage.getItem("store_font") || "Inter";
        document.documentElement.style.setProperty("--store-primary", primary);
        document.documentElement.style.setProperty("--store-secondary", secondary);
        document.documentElement.style.setProperty("--store-accent", accent);
        document.documentElement.style.setProperty("--store-background", background);
        document.documentElement.style.setProperty("--store-font", font);
        const logo = localStorage.getItem("store_logo") || "/logo.png";
        const storeName = localStorage.getItem("store_name") || "Nest Mart & Grocery";
        document.documentElement.style.setProperty("--store-logo", logo);
        document.documentElement.style.setProperty("--store-name", storeName);
        // Also apply to body inline styles to ensure full-page background and font update
        if (typeof document !== "undefined" && document.body) {
          document.body.style.background = `var(--store-background, ${background})`;
          document.body.style.fontFamily = `var(--store-font, ${font})`;
        }
        // Also apply inline styles directly to admin root and main content to guarantee update
        try {
          const adminRoot = document.getElementById("admin-root");
          if (adminRoot) {
            adminRoot.style.background = `var(--store-background, ${background})`;
            adminRoot.style.fontFamily = `var(--store-font, ${font})`;
          }

          // apply to main content areas inside admin if present
          const mains = document.querySelectorAll("#admin-root .flex-1");
          mains.forEach((el) => {
            (el as HTMLElement).style.background = `var(--store-background, ${background})`;
          });
        } catch (e) {
          // ignore
        }

        // Compute a card background and accessible text colors derived from primary/background
        try {
          const hexToRgb = (hex: string) => {
            const h = hex.replace("#", "");
            const bigint = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
            return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
          };

          const luminance = (r: number, g: number, b: number) => {
            const a = [r, g, b].map((v) => {
              v /= 255;
              return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
          };

          const mix = (hex1: string, hex2: string, weight = 0.5) => {
            const c1 = hexToRgb(hex1);
            const c2 = hexToRgb(hex2);
            const r = Math.round(c1.r * (1 - weight) + c2.r * weight);
            const g = Math.round(c1.g * (1 - weight) + c2.g * weight);
            const b = Math.round(c1.b * (1 - weight) + c2.b * weight);
            const toHex = (n: number) => n.toString(16).padStart(2, '0');
            return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
          };

          // Derive card background by slightly mixing background with white or black depending on luminance
          const bgRgb = hexToRgb(background);
          const bgLum = luminance(bgRgb.r, bgRgb.g, bgRgb.b);
          const cardBg = bgLum > 0.6 ? mix(background, '#000000', 0.06) : mix(background, '#ffffff', 0.06);

          // Decide text colors for primary contrast
          const primaryRgb = hexToRgb(primary);
          const primaryLum = luminance(primaryRgb.r, primaryRgb.g, primaryRgb.b);
          const activeText = primaryLum > 0.55 ? '#000000' : '#ffffff';

          // Text color for normal items: try var(--store-text) fallback
          const textColor = window.getComputedStyle(document.documentElement).getPropertyValue('--store-text') || '#374151';

          document.documentElement.style.setProperty('--store-card-background', cardBg);
          document.documentElement.style.setProperty('--store-active-text', activeText);
          document.documentElement.style.setProperty('--store-text', textColor.trim() || '#374151');
          // border color derived from primary/background for subtle outlines
          const border = mix(background, primary, 0.12);
          document.documentElement.style.setProperty('--store-border', border);
          // Also set logo and store-name values as CSS properties compatible with CSS usage
          document.documentElement.style.setProperty('--store-logo-url', `url(${logo})`);
          document.documentElement.style.setProperty('--store-name', storeName);
          // Product / Blog card sizes from storage
          const productSize = localStorage.getItem('store_card_shop') || 'medium';
          const homeSize = localStorage.getItem('store_card_home') || null;
          const blogSize = localStorage.getItem('store_card_blog') || 'medium';
          const mapProduct = (s: string) => {
            // keep width mapping but increase height to 300px per project requirement
            if (s === 'small') return { w: '200px', h: '300px' };
            if (s === 'large') return { w: '288px', h: '300px' };
            return { w: '245px', h: '300px' };
          };
          const mapHome = (s: string | null) => {
            if (s === 'small') return { w: '250px', h: '250px' };
            if (s === 'large') return { w: '350px', h: '350px' };
            return { w: '300px', h: '300px' };
          };
          const mapBlog = (s: string | null) => {
            // Keep default blog sizes unchanged (use 'medium' mapping if blogSize is null)
            if (s === 'small') return { w: '400px', h: '300px' };
            if (s === 'large') return { w: '500px', h: '300px' };
            return { w: '450px', h: '300px' };
          };
          const p = mapProduct(productSize);
          const b = mapBlog(blogSize);
          const h = mapHome(homeSize);
          document.documentElement.style.setProperty('--store-home-card-width', h.w);
          document.documentElement.style.setProperty('--store-home-card-height', h.h);
          document.documentElement.style.setProperty('--store-product-card-width', p.w);
          document.documentElement.style.setProperty('--store-product-card-height', p.h);
          // We default blog sizes to medium, but we will not override Blog page behavior
          document.documentElement.style.setProperty('--store-blog-card-width', b.w);
          document.documentElement.style.setProperty('--store-blog-card-height', b.h);
        } catch (e) {
          // ignore any parsing errors
        }
      } catch (e) {
        // ignore in environments without localStorage
      }
    };

    // Apply once on mount
    applyFromStorage();

    // Listen for storage events (other tabs) and custom theme-change event
    window.addEventListener("storage", applyFromStorage);
    window.addEventListener("theme-change", applyFromStorage as EventListener);

    return () => {
      window.removeEventListener("storage", applyFromStorage);
      window.removeEventListener("theme-change", applyFromStorage as EventListener);
    };
  }, []);

  return null;
}
