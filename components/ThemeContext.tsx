'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type CardSize = 'small' | 'medium' | 'large';

interface ThemeState {
  themeColors: { primary: string; secondary: string; accent: string; background: string };
  font: string;
  logo: string;
  storeName: string;
  homeCardSize: CardSize;
  shopCardSize: CardSize;
  blogCardSize: CardSize;
}

interface ThemeContextType extends ThemeState {
  setThemeColors: (colors: { primary: string; secondary: string; accent: string; background: string }) => void;
  setFont: (font: string) => void;
  setLogo: (logo: string) => void;
  setStoreName: (name: string) => void;
  setHomeCardSize: (size: CardSize) => void;
  setShopCardSize: (size: CardSize) => void;
  setBlogCardSize: (size: CardSize) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const defaultState: ThemeState = {
  themeColors: { primary: '#3B82F6', secondary: '#FACC15', accent: '#10B981', background: '#FFFFFF' },
  font: 'Inter',
  logo: '/next.svg',
  storeName: 'Nest Mart & Grocery',
  homeCardSize: 'medium',
  shopCardSize: 'medium',
  blogCardSize: 'medium',
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ThemeState>(() => {
    if (typeof window !== 'undefined') {
      // Try new key first, then old keys for migration
      const saved = localStorage.getItem('themeState');
      if (saved) {
        return JSON.parse(saved);
      }
      // Load from old localStorage keys
      const oldState: ThemeState = {
        themeColors: {
          primary: localStorage.getItem('store_primary') || defaultState.themeColors.primary,
          secondary: localStorage.getItem('store_secondary') || defaultState.themeColors.secondary,
          accent: localStorage.getItem('store_accent') || defaultState.themeColors.accent,
          background: localStorage.getItem('store_background') || defaultState.themeColors.background,
        },
        font: localStorage.getItem('store_font') || defaultState.font,
        logo: localStorage.getItem('store_logo') || defaultState.logo,
        storeName: localStorage.getItem('store_name') || defaultState.storeName,
        homeCardSize: (localStorage.getItem('store_card_home') as CardSize) || defaultState.homeCardSize,
        shopCardSize: (localStorage.getItem('store_card_shop') as CardSize) || defaultState.shopCardSize,
        blogCardSize: (localStorage.getItem('store_card_blog') as CardSize) || defaultState.blogCardSize,
      };
      return oldState;
    }
    return defaultState;
  });

  // Function to apply CSS variables and localStorage
  const applyTheme = (newState: ThemeState) => {
    try {
      localStorage.setItem('themeState', JSON.stringify(newState));
      // Set CSS variables
      document.documentElement.style.setProperty('--store-primary', newState.themeColors.primary);
      document.documentElement.style.setProperty('--store-secondary', newState.themeColors.secondary);
      document.documentElement.style.setProperty('--store-accent', newState.themeColors.accent);
      document.documentElement.style.setProperty('--store-background', newState.themeColors.background);
      document.documentElement.style.setProperty('--store-font', newState.font);
      document.documentElement.style.setProperty('--store-logo-url', `url(${newState.logo})`);
      document.documentElement.style.setProperty('--store-name', newState.storeName);

      // Card sizes
      const mapHome = (s: CardSize) => {
        if (s === 'small') return { w: '250px', h: '250px' };
        if (s === 'large') return { w: '350px', h: '350px' };
        return { w: '300px', h: '300px' };
      };
      const mapProduct = (s: CardSize) => {
        if (s === 'small') return { w: '200px', h: '300px' };
        if (s === 'large') return { w: '288px', h: '300px' };
        return { w: '245px', h: '300px' };
      };
      const mapBlog = (s: CardSize) => {
        if (s === 'small') return { w: '400px', h: '300px' };
        if (s === 'large') return { w: '500px', h: '300px' };
        return { w: '450px', h: '300px' };
      };

      const h = mapHome(newState.homeCardSize);
      const p = mapProduct(newState.shopCardSize);
      const b = mapBlog(newState.blogCardSize);

      document.documentElement.style.setProperty('--store-home-card-width', h.w);
      document.documentElement.style.setProperty('--store-home-card-height', h.h);
      document.documentElement.style.setProperty('--store-product-card-width', p.w);
      document.documentElement.style.setProperty('--store-product-card-height', p.h);
      document.documentElement.style.setProperty('--store-blog-card-width', b.w);
      document.documentElement.style.setProperty('--store-blog-card-height', b.h);

      // Additional derived styles (from original)
      const primaryLum = getLuminance(newState.themeColors.primary);
      const cardBg = primaryLum > 0.5 ? '#000000' : '#ffffff';
      const activeText = primaryLum > 0.55 ? '#000000' : '#ffffff';
      const textColor = window.getComputedStyle(document.documentElement).getPropertyValue('--store-text') || '#374151';
      document.documentElement.style.setProperty('--store-card-background', cardBg);
      document.documentElement.style.setProperty('--store-active-text', activeText);
      document.documentElement.style.setProperty('--store-text', textColor.trim() || '#374151');
      const border = mix(newState.themeColors.background, newState.themeColors.primary, 0.12);
      document.documentElement.style.setProperty('--store-border', border);

      // Dispatch event for other components
      window.dispatchEvent(new Event('theme-change'));
    } catch (e) {
      // Ignore errors
    }
  };

  useEffect(() => {
    applyTheme(state);
  }, [state]);

  const setThemeColors = (colors: { primary: string; secondary: string; accent: string; background: string }) => {
    setState((prev) => ({ ...prev, themeColors: colors }));
  };

  const setFont = (font: string) => {
    setState((prev) => ({ ...prev, font }));
  };

  const setLogo = (logo: string) => {
    setState((prev) => ({ ...prev, logo }));
  };

  const setStoreName = (name: string) => {
    setState((prev) => ({ ...prev, storeName: name }));
  };

  const setHomeCardSize = (size: CardSize) => {
    setState((prev) => ({ ...prev, homeCardSize: size }));
  };

  const setShopCardSize = (size: CardSize) => {
    setState((prev) => ({ ...prev, shopCardSize: size }));
  };

  const setBlogCardSize = (size: CardSize) => {
    setState((prev) => ({ ...prev, blogCardSize: size }));
  };

  return (
    <ThemeContext.Provider
      value={{
        ...state,
        setThemeColors,
        setFont,
        setLogo,
        setStoreName,
        setHomeCardSize,
        setShopCardSize,
        setBlogCardSize,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Helper functions (from original)
function getLuminance(color: string): number {
  const rgb = hexToRgb(color);
  return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : { r: 0, g: 0, b: 0 };
}

function mix(color1: string, color2: string, weight: number): string {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);
  const r = Math.round(c1.r * (1 - weight) + c2.r * weight);
  const g = Math.round(c1.g * (1 - weight) + c2.g * weight);
  const b = Math.round(c1.b * (1 - weight) + c2.b * weight);
  return `rgb(${r}, ${g}, ${b})`;
}