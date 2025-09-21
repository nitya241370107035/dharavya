"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Map, Star, Heart, List, Bot, Bus, Train, Car, Plane, Footprints, Clock, Wallet, History, Architecture, Camera } from "lucide-react";

export default function TripPlannerHome() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <List className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-2">Select Monuments</h3>
          <p className="text-sm text-muted-foreground">Choose the monuments you want to visit.</p>
        </Card>
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <Bot className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-2">AI Recommendation</h3>
          <p className="text-sm text-muted-foreground">Get suggestions based on your preferences.</p>
        </Card>
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <Star className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nearby Attractions</h3>
          <p className="text-sm text-muted-foreground">Discover heritage sites near your route.</p>
        </Card>
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <Heart className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-lg font-semibold mb-2">Saved Plans</h3>
          <p className="text-sm text-muted-foreground">Access your previously created itineraries.</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trip Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold mb-2">Travel Mode</h4>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline"><Bus className="mr-2" />Bus</Button>
              <Button variant="outline"><Train className="mr-2" />Train</Button>
              <Button variant="outline"><Car className="mr-2" />Car</Button>
              <Button variant="outline"><Plane className="mr-2" />Flight</Button>
              <Button variant="outline"><Footprints className="mr-2" />Walking</Button>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Time Available</h4>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline">Half-day</Button>
              <Button variant="outline">Full-day</Button>
              <Button variant="outline">Multiple days</Button>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Budget Level</h4>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline">Low</Button>
              <Button variant="outline">Medium</Button>
              <Button variant="outline">High</Button>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Interest Type</h4>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline"><History className="mr-2" />History</Button>
              <Button variant="outline"><Architecture className="mr-2" />Architecture</Button>
              <Button variant="outline">Fun Facts</Button>
              <Button variant="outline"><Camera className="mr-2" />Photography</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="text-center">
        <Button size="lg">
          <Bot className="mr-2" /> Generate AI-Powered Itinerary
        </Button>
      </div>

    </div>
  );
}
