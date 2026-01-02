"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import dynamic from 'next/dynamic';
import AdminSidebar from '@/components/admin/AdminSidebar';
const ThemeEditor = dynamic(() => import('@/components/admin/ThemeEditor'), { ssr: false });

export default function SetupGateClient({ defaultTenant = "nike" }: { defaultTenant?: string }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const setupLocal = localStorage.getItem("store_setup_completed") === 'true';
      const setupCookie = typeof document !== 'undefined' ? document.cookie.split('; ').some(c => c.trim().startsWith('store_setup_completed=true')) : false;
      const setup = setupLocal || setupCookie;
      const path = pathname || (typeof window !== 'undefined' ? window.location.pathname : '/');
      if (!setup && !path.startsWith("/admin")) {
        router.replace(`/admin/${defaultTenant}`);
      }
    } catch (e) {
      // ignore non-browser environments
    }
  }, [pathname, router, defaultTenant]);

  return null;
}
