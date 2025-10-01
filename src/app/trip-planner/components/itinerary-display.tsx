// src/app/trip-planner/components/itinerary-display.tsx
"use client";

import React from "react";
import { type TripPlannerOutput } from "@/ai/flows/trip-planner-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Clock, Bus, Train, Car, Plane, Footprints, Hotel, Utensils, Lightbulb, User, Route, ArrowLeft, Wallet
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function isMonumentStop(item: any): item is { monumentName: string } {
    return 'monumentName' in item;
}

function isRouteSegment(item: any): item is { from: string } {
    return 'from' in item;
}


export default function ItineraryDisplay({
  itineraryResult,
  onReset
}: {
  itineraryResult: TripPlannerOutput;
  onReset: () => void;
}) {
  const { itinerary, recommendations, aiTips, estimatedCost } = itineraryResult;

  const renderIcon = (travelMode: string) => {
    switch (travelMode) {
      case "Bus": return <Bus className="w-5 h-5 text-primary" />;
      case "Train": return <Train className="w-5 h-5 text-primary" />;
      case "Car": return <Car className="w-5 h-5 text-primary" />;
      case "Flight": return <Plane className="w-5 h-5 text-primary" />;
      case "Walking": return <Footprints className="w-5 h-5 text-primary" />;
      default: return <Route className="w-5 h-5 text-primary" />;
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Your Generated Itinerary
        </h1>
        <Button variant="outline" onClick={onReset}>
          <ArrowLeft className="mr-2" />
          Plan a New Trip
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="animate-fade-in" style={{ animationDelay: '150ms' }}>
            <CardHeader>
              <CardTitle>Trip Route</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative pl-6">
                {itinerary.map((item, index) => (
                   <React.Fragment key={index}>
                    <div className="absolute left-[30px] top-0 h-full w-0.5 bg-border -translate-x-1/2" />
                     <div
                        className="relative mb-8 animate-fade-in"
                        style={{ animationDelay: `${100 * index}ms` }}
                      >
                        <div className="absolute left-6 -translate-x-1/2 top-1.5 z-10 w-8 h-8 rounded-full bg-background flex items-center justify-center border-2 border-primary">
                            {isMonumentStop(item) ? <User className="w-5 h-5 text-primary" /> : renderIcon(item.travelMode)}
                        </div>
                        <div className="pl-12">
                            {isMonumentStop(item) ? (
                                <>
                                    <h4 className="font-bold">{item.monumentName}</h4>
                                    <p className="text-sm text-muted-foreground">{item.reasoning}</p>
                                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1"><Clock className="w-3 h-3"/> {item.estimatedVisitingTime}</div>
                                        <div className="flex items-center gap-1"><Lightbulb className="w-3 h-3"/> Best time: {item.bestTimeToVisit}</div>
                                    </div>
                                </>
                            ) : (
                                <>
                                     <h4 className="font-bold">Travel from {item.from} to {item.to}</h4>
                                     <p className="text-sm text-muted-foreground">{item.directions}</p>
                                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1"><Clock className="w-3 h-3"/> {item.estimatedTime}</div>
                                    </div>
                                </>
                            )}
                        </div>
                     </div>
                   </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
            <Card className="animate-fade-in" style={{ animationDelay: '300ms' }}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wallet /> Estimated Expenses</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="text-muted-foreground">Total</span>
                            <span className="text-2xl font-bold">{estimatedCost.total}</span>
                        </div>
                        <Separator />
                        <div className="space-y-2 text-sm">
                            {estimatedCost.breakdown.map((item, index) => (
                                <div key={index} className="flex justify-between">
                                    <span className="text-muted-foreground">{item.item}</span>
                                    <span className="font-medium">{item.cost}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card className="animate-fade-in" style={{ animationDelay: '450ms' }}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Lightbulb className="text-amber-400" /> AI Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {aiTips.map((tip, index) => (
                        <p
                          key={index}
                          className="text-sm text-muted-foreground p-2 bg-muted/50 rounded-md animate-fade-in"
                          style={{ animationDelay: `${150 * index}ms` }}
                        >
                          {tip}
                        </p>
                    ))}
                </CardContent>
            </Card>
             <Card className="animate-fade-in" style={{ animationDelay: '600ms' }}>
                <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {recommendations.restaurants && recommendations.restaurants.length > 0 && (
                        <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2"><Utensils /> Restaurants</h4>
                            <div className="flex flex-wrap gap-2">
                                {recommendations.restaurants.map((item, index) => <Badge key={index} variant="secondary">{item}</Badge>)}
                            </div>
                        </div>
                    )}
                     {recommendations.hotels && recommendations.hotels.length > 0 && (
                        <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2"><Hotel /> Hotels</h4>
                            <div className="flex flex-wrap gap-2">
                                {recommendations.hotels.map((item, index) => <Badge key={index} variant="secondary">{item}</Badge>)}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
