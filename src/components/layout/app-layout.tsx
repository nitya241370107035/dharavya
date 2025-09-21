"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./sidebar";
import CulturalChatbot from "../ai/cultural-chatbot";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 min-h-screen">
        {children}
      </main>
      <CulturalChatbot />
    </SidebarProvider>
  );
}
