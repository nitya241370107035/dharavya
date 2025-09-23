
import AppLayout from "@/components/layout/app-layout";
import { monuments } from "@/lib/monuments";
import MonumentCard from "@/components/monument-card";

export default function ExplorePage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-8 p-4 md:p-8 pt-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
            Explore the Monuments
          </h1>
          <p className="text-muted-foreground">
            Discover the rich cultural heritage of India through its iconic monuments.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {monuments.map((monument) => (
            <MonumentCard key={monument.id} monument={monument} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
