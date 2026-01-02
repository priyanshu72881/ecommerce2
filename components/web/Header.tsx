"use client";
import { useEffect, useState } from "react";
// using standard <img> for dynamic logo instead of Next.js Image to support data-URLs
import Link from "next/link";
import { Search, Heart, ShoppingCart, User, GitCompare, Menu } from "lucide-react";
import CartDrawer from "@/components/web/CartDrawer";
import WishlistDrawer from "@/components/web/WishlistDrawer";
import { useCart } from "@/components/CartProvider";

export default function Header() {
  const [logo, setLogo] = useState(() => (typeof window !== 'undefined' ? localStorage.getItem('store_logo') || '/logo.png' : '/logo.png'));
  const [storeName, setStoreName] = useState(() => (typeof window !== 'undefined' ? localStorage.getItem('store_name') || 'Nest Mart & Grocery' : 'Nest Mart & Grocery'));

  useEffect(() => {
    const updateFromStorage = () => {
      setLogo(localStorage.getItem('store_logo') || '/logo.png');
      setStoreName(localStorage.getItem('store_name') || 'Nest Mart & Grocery');
    };
    updateFromStorage();
    window.addEventListener('storage', updateFromStorage);
    window.addEventListener('theme-change', updateFromStorage as EventListener);
    return () => {
      window.removeEventListener('storage', updateFromStorage);
      window.removeEventListener('theme-change', updateFromStorage as EventListener);
    };
  }, []);

  const cartContext = useCart();
  const cartCount = cartContext?.cartCount || 0;
  const wishlistCount = cartContext?.wishlistCount || 0;

  const [openCart, setOpenCart] = useState(false);
  const [openWishlist, setOpenWishlist] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="w-full border-b" id="about" style={{ background: 'var(--store-background, #f8fafc)' }}>
      {/* Top Bar */}
      

      {/* Main Header */}
      <div className="max-w-[1250px] mx-auto flex items-center justify-between py-3 px-4">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* Use img instead of next/image for dynamic base64 data urls to avoid loader issues */}
          <img src={logo} alt="logo" width={40} height={40} className="object-contain h-10 w-10" />
          <h2 className="font-bold text-xl" style={{ color: 'var(--store-primary, #16a34a)' }}>{storeName}</h2>
        </div>

        {/* Search Bar - hidden on small screens */}
        <div className="hidden sm:flex items-center">
          <input
            type="text"
            placeholder="Search for products..."
            className="border w-[350px] sm:w-[350px] px-3 py-2 rounded-l-lg outline-none text-gray-800"
          />
          <button className="px-4 py-2 rounded-r-lg" style={{ background: 'var(--store-primary, #16a34a)', color: 'var(--store-active-text, #ffffff)' }}>
            Search
          </button>
        </div>
        {/* Mobile search button */}
        <div className="sm:hidden flex items-center gap-2">
          <button aria-label="Open menu" onClick={() => setMobileNavOpen(true)} className="p-2 rounded bg-gray-100">
            <Menu size={18} />
          </button>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-5 text-gray-600 text-sm">
          
          <button onClick={() => setOpenWishlist(true)} className="flex items-center gap-1 cursor-pointer" aria-label="Open wishlist">
            <Heart size={18} />
            <span className="ml-1 font-medium hidden sm:inline">Wishlist</span>
            <span className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs bg-white text-black" style={{ border: '1px solid var(--store-border, #d1d5db)' }}>{wishlistCount}</span>
          </button>
          <Link href="/order" className="flex items-center gap-1 cursor-pointer" aria-label="Go to cart">
            <ShoppingCart size={18} />
            <span className="ml-1 font-medium hidden sm:inline">Cart</span>
            <span className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full text-xs bg-white text-black" style={{ border: '1px solid var(--store-border, #d1d5db)' }}>{cartCount}</span>
          </Link>
          <div className="flex items-center gap-1 cursor-pointer">
            <User size={18} /> Account
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="w-full border-t">
        <div className="max-w-[1250px] mx-auto flex items-center justify-between py-2 px-4 text-sm font-medium">

          {/* <button className="px-4 py-2 rounded flex gap-2 items-center" style={{ background: 'var(--store-primary, #16a34a)', color: 'var(--store-active-text, #ffffff)' }}>
            Browse All Categories
          </button> */}

          <ul className="hidden md:flex gap-10 text-gray-800 ml-105">
            <li className="cursor-pointer hover-primary">Home</li>
            <li className="cursor-pointer hover-primary">
              <Link href="/about">About</Link>
            </li>
            <li className="cursor-pointer transition-colors duration-200 hover-primary">
             <Link href="/shop">Shop</Link>
             </li>
            
            <Link href="/blog" className="cursor-pointer hover-primary">
              Blog
            </Link>
            <li className="cursor-pointer transition-colors duration-200 hover-primary">
             <Link href="/contact">Contact</Link>
             </li>
          </ul>

          <p className="hidden md:flex font-bold text-lg items-center gap-2" style={{ color: 'var(--store-primary, #16a34a)' }}>
            📞 1900 888 123
            <span className="text-gray-500 text-[10px]">24/7 Support Center</span>
          </p>
        </div>
      </nav>
      {/* Mobile nav overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileNavOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6 shadow-lg overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="font-bold text-lg" style={{ color: 'var(--store-primary, #16a34a)' }}>{storeName}</div>
              <button onClick={() => setMobileNavOpen(false)} className="p-1 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="space-y-3">
              <Link href="/" className="block px-3 py-2 rounded">Home</Link>
              <Link href="/about" className="block px-3 py-2 rounded">About</Link>
              <Link href="/shop" className="block px-3 py-2 rounded">Shop</Link>
              <Link href="/blog" className="block px-3 py-2 rounded">Blog</Link>
              <Link href="/contact" className="block px-3 py-2 rounded">Contact</Link>
            </nav>
          </div>
        </div>
      )}
      <CartDrawer open={openCart} onCloseAction={() => setOpenCart(false)} />
      <WishlistDrawer open={openWishlist} onCloseAction={() => setOpenWishlist(false)} />
    </header>
  );
}
