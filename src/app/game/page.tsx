"use client";

import AppLayout from "@/components/layout/app-layout";
import dynamic from "next/dynamic";

const MonumentPlacementGame = dynamic(
    () => import("./components/monument-placement-game"),
    { ssr: false }
);

export default function GamePage() {
  return (
    <AppLayout>
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
          Place the Monument
        </h1>
        <p className="text-muted-foreground mb-6">
          A monument will be shown. Click its location on the map to score points. The closer you are, the more you score!
        </p>
        <MonumentPlacementGame />
      </div>
    </AppLayout>
  );
}
