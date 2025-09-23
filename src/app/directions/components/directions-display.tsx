"use client";

import React from "react";
import Image from "next/image";
import { type DirectionsOutput } from "@/ai/flows/directions-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Lightbulb, Route, ArrowLeft, Map
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function DirectionsDisplay({
  directionsResult,
  onReset
}: {
  directionsResult: DirectionsOutput;
  onReset: () => void;
}) {
  const { summary, route, aiTips, mapImageUrl } = directionsResult;

  return (
    <div className="space-y-8">
       <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Your Route is Ready
        </h1>
        <Button variant="outline" onClick={onReset}>
          <ArrowLeft className="mr-2" />
          Plan a New Route
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Route Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{summary}</p>
                </CardContent>
            </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Route /> Step-by-Step Directions</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-96 pr-4">
                    <div className="relative pl-6">
                        {route.map((item, index) => (
                        <React.Fragment key={index}>
                            <div className="absolute left-[30px] top-0 h-full w-0.5 bg-border -translate-x-1/2" />
                            <div className="relative mb-8">
                                <div className="absolute left-6 -translate-x-1/2 top-1.5 z-10 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                                    {index + 1}
                                </div>
                                <div className="pl-12">
                                    <h4 className="font-bold">{item.instruction}</h4>
                                    <p className="text-sm text-muted-foreground">{item.name}</p>
                                </div>
                            </div>
                        </React.Fragment>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Map/> Map</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                        <Image src={mapImageUrl} alt="Map of the route" fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Lightbulb className="text-amber-400" /> AI Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {aiTips.map((tip, index) => (
                        <p key={index} className="text-sm text-muted-foreground p-3 bg-muted/50 rounded-md border border-dashed">{tip}</p>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
