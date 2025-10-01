
import { monuments } from "@/lib/monuments";
import { notFound } from "next/navigation";
import AppLayout from "@/components/layout/app-layout";
import MonumentDetailView from "./components/monument-detail-view";
import { getReviewsByMonumentId } from "@/lib/reviews";

export async function generateStaticParams() {
  return monuments.map((monument) => ({
    id: monument.id,
  }));
}

export default async function MonumentPage({ params }: { params: { id: string } }) {
  const monument = monuments.find((m) => m.id === params.id);

  if (!monument) {
    notFound();
  }

  // Preload reviews for the component, though they will be re-fetched client-side
  // This is a good practice for initial server render
  const initialReviews = getReviewsByMonumentId(params.id);

  return (
    <AppLayout>
      <div className="animate-fade-in">
        <MonumentDetailView monument={monument} />
      </div>
    </AppLayout>
  );
}
