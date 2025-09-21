import { monuments } from "@/lib/monuments";
import { notFound } from "next/navigation";
import AppLayout from "@/components/layout/app-layout";
import MonumentDetailView from "./components/monument-detail-view";

export async function generateStaticParams() {
  return monuments.map((monument) => ({
    id: monument.id,
  }));
}

export default function MonumentPage({ params }: { params: { id: string } }) {
  const monument = monuments.find((m) => m.id === params.id);

  if (!monument) {
    notFound();
  }

  return (
    <AppLayout>
      <MonumentDetailView monument={monument} />
    </AppLayout>
  );
}
