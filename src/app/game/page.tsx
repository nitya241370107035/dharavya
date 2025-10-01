import AppLayout from "@/components/layout/app-layout";
import MonumentPlacementGame from "./components/monument-placement-game";

export default function GamePage() {
  return (
    <AppLayout>
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
          Place the Monument
        </h1>
        <p className="text-muted-foreground mb-6">
          Drag and drop the monuments onto their correct locations on the map to score points.
        </p>
        <MonumentPlacementGame />
      </div>
    </AppLayout>
  );
}
