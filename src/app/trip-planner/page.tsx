import AppLayout from "@/components/layout/app-layout";
import TripPlannerHome from "./components/trip-planner-home";
import ItineraryDisplay from "./components/itinerary-display";

export default function TripPlannerPage() {
  return (
    <AppLayout>
      <div className="container mx-auto p-4 md:p-8 animate-fade-in">
        <TripPlannerHome />
      </div>
    </AppLayout>
  );
}
