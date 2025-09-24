
"use client";

import type { Monument } from "@/lib/monuments";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import CulturalChatbot from "@/components/ai/cultural-chatbot";
import { Clock, Archive, Scaling, Lightbulb } from "lucide-react";
import ReviewList from "@/components/reviews/review-list";
import ReviewForm from "@/components/reviews/review-form";
import { Separator } from "@/components/ui/separator";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const Monument3DViewer = dynamic(() => import("./monument-3d-viewer"), {
  ssr: false,
  loading: () => <Skeleton className="aspect-video w-full" />,
});


export default function MonumentDetailView({
  monument,
}: {
  monument: Monument;
}) {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          {monument.name}
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          {monument.summary}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <Monument3DViewer monument={monument} />
        </div>
        <div className="lg:col-span-2">
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="history">
                <Clock className="w-4 h-4 mr-2" /> History
              </TabsTrigger>
              <TabsTrigger value="architecture">
                <Scaling className="w-4 h-4 mr-2" /> Architecture
              </TabsTrigger>
              <TabsTrigger value="fun-facts">
                <Lightbulb className="w-4 h-4 mr-2" /> Fun Facts
              </TabsTrigger>
            </TabsList>
            <TabsContent value="history" className="mt-4 prose prose-sm max-w-none dark:prose-invert">
                <p>{monument.history}</p>
            </TabsContent>
            <TabsContent value="architecture" className="mt-4 prose prose-sm max-w-none dark:prose-invert">
                <p>{monument.architecture}</p>
            </TabsContent>
            <TabsContent value="fun-facts" className="mt-4 prose prose-sm max-w-none dark:prose-invert">
                <p>{monument.funFacts}</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      <Separator className="my-12" />

      <div>
        <h2 className="text-3xl font-headline font-bold mb-6">Reviews & Ratings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <h3 className="text-xl font-semibold mb-4">Leave a Review</h3>
                <ReviewForm monumentId={monument.id} />
            </div>
            <div>
                <h3 className="text-xl font-semibold mb-4">Visitor Feedback</h3>
                <ReviewList monumentId={monument.id} />
            </div>
        </div>
      </div>
    </div>
  );
}
