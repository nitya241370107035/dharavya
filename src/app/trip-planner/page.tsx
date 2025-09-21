import AppLayout from "@/components/layout/app-layout";
import TripPlannerHome from "./components/trip-planner-home";

export default function TripPlannerPage() {
  return (
    <AppLayout>
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
          Your Cultural Journey Planner
        </h1>
        <p className="text-muted-foreground mb-6">
          Plan your visits to Indian monuments efficiently with our AI-powered trip planner.
        </p>
        <TripPlannerHome />
      </div>
    </AppLayout>
  );
}
