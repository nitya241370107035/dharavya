// src/components/layout/app-layout.tsx
"use client";

import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./sidebar";
import AppHeader from "./app-header";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

// Dynamically import the CulturalChatbot, but disable SSR
const CulturalChatbot = dynamic(() => import("../ai/cultural-chatbot"), {
  ssr: false,
});

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const monumentName = pathname.startsWith('/monuments/') 
    ? pathname.split('/')[2].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) 
    : undefined;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <AppHeader />
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
      <CulturalChatbot monumentName={monumentName} />
    </SidebarProvider>
  );
}
