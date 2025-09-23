"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./sidebar";
import CulturalChatbot from "../ai/cultural-chatbot";
import AppHeader from "./app-header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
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
      <CulturalChatbot />
    </SidebarProvider>
  );
}
