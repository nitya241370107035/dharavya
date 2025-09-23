// src/components/layout/app-header.tsx
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { AppLogo } from "@/components/icons/app-logo";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 md:hidden">
        <SidebarTrigger />
        <div className="flex items-center gap-2">
            <AppLogo className="w-6 h-6 text-primary" />
            <span className="text-md font-semibold font-headline">
              Monumental India
            </span>
        </div>
    </header>
  );
}
