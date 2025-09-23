
import AppLayout from "@/components/layout/app-layout";
import { monuments } from "@/lib/monuments";
import MonumentCard from "@/components/monument-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-8 p-4 md:p-8 pt-6">
        <div className="text-center bg-card p-8 rounded-lg shadow-sm">
          <h1 className="text-4xl font-bold tracking-tight font-headline text-primary">
            Welcome to Monumental India
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Your personal gateway to the rich cultural heritage of India. Explore iconic monuments in stunning 3D, bring them to life with Augmented Reality, and plan your next adventure with our AI-powered trip planner. Let's begin your journey!
          </p>
        </div>
        
        <div>
            <h2 className="text-3xl font-bold tracking-tight font-headline mb-6">
            Explore the Monuments
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {monuments.map((monument) => (
                <MonumentCard key={monument.id} monument={monument} />
            ))}
            </div>
        </div>
      </div>
    </AppLayout>
  );
}
