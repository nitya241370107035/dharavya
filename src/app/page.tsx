
import AppLayout from "@/components/layout/app-layout";
import { monuments } from "@/lib/monuments";
import MonumentCard from "@/components/monument-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredMonuments = monuments.slice(0, 5);

  return (
    <AppLayout>
      <div className="flex-1">
        <section className="flex flex-col items-center justify-center text-center p-8 md:p-16 bg-card/50">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-headline text-primary">
            Welcome to Monumental India
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Our mission is to bring India's magnificent cultural heritage to your fingertips. Through immersive 3D models and Augmented Reality, we aim to make history interactive, accessible, and unforgettable for everyone, everywhere.
          </p>
          <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore ancient stories, marvel at architectural wonders, and embark on a digital pilgrimage through time.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/explore">
              Start Exploring <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </section>
        
        <section className="py-12 md:py-16">
            <div className="container mx-auto">
              <h2 className="text-3xl font-bold tracking-tight font-headline mb-8 text-center">
                Featured Monuments
              </h2>
              <Carousel 
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl xl:max-w-7xl mx-auto"
              >
                <CarouselContent>
                  {featuredMonuments.map((monument) => (
                    <CarouselItem key={monument.id} className="sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                       <div className="p-1 h-full">
                         <MonumentCard monument={monument} className="h-full" />
                       </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
              </Carousel>
            </div>
        </section>
      </div>
    </AppLayout>
  );
}
