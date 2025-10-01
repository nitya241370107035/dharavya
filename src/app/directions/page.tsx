import AppLayout from "@/components/layout/app-layout";
import DirectionsHome from "./components/directions-home";

export default function DirectionsPage() {
  return (
    <AppLayout>
      <div className="container mx-auto p-4 md:p-8 animate-fade-in">
        <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
          Get Directions
        </h1>
        <p className="text-muted-foreground mb-6">
          Find the best route to your favorite monuments.
        </p>
        <DirectionsHome />
      </div>
    </AppLayout>
  );
}
