// src/app/trip-planner/components/trip-planner-home.tsx
"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { planTrip } from "@/ai/flows/trip-planner";
import { TripPlannerInputSchema, type TripPlannerInput, type TripPlannerOutput } from "@/ai/flows/trip-planner-types";
import { monuments } from "@/lib/monuments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  Map, Star, Heart, List, Bot, Bus, Train, Car, Plane, Footprints, Clock, Wallet, History, Landmark, Camera, Loader2
} from "lucide-react";
import ItineraryDisplay from "./itinerary-display";

export default function TripPlannerHome() {
  const { toast } = useToast();
  const [itinerary, setItinerary] = React.useState<TripPlannerOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<TripPlannerInput>({
    resolver: zodResolver(TripPlannerInputSchema),
    defaultValues: {
      monuments: [],
      travelMode: "Car",
      timeAvailable: "Full-day",
      budgetLevel: "Medium",
      interestType: ["History"],
    },
  });

  const onSubmit = async (data: TripPlannerInput) => {
    if (data.monuments.length === 0) {
      toast({
        variant: "destructive",
        title: "No monuments selected",
        description: "Please select at least one monument to plan your trip.",
      });
      return;
    }
    setIsLoading(true);
    setItinerary(null);
    try {
      const result = await planTrip(data);
      setItinerary(result);
    } catch (error) {
      console.error("Failed to generate itinerary:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate the itinerary. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <h2 className="text-xl font-semibold">Generating your itinerary...</h2>
        <p className="text-muted-foreground">Our AI is planning the perfect cultural journey for you.</p>
      </div>
    )
  }

  if (itinerary) {
    return <ItineraryDisplay itineraryResult={itinerary} onReset={() => setItinerary(null)} />;
  }


  return (
    <div className="animate-fade-in">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
                AI Trip Planner
            </h1>
            <p className="text-muted-foreground">
                Let our AI craft the perfect itinerary for your cultural adventure.
            </p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
            <CardHeader>
            <CardTitle>1. Select Monuments</CardTitle>
            </CardHeader>
            <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {monuments.map((monument) => (
                <Controller
                    key={monument.id}
                    control={form.control}
                    name="monuments"
                    render={({ field }) => (
                    <div className="flex items-center space-x-2">
                        <Checkbox
                        id={monument.id}
                        checked={field.value?.includes(monument.name)}
                        onCheckedChange={(checked) => {
                            return checked
                            ? field.onChange([...(field.value || []), monument.name])
                            : field.onChange(
                                field.value?.filter(
                                (value) => value !== monument.name
                                )
                            );
                        }}
                        />
                        <label
                        htmlFor={monument.id}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                        {monument.name}
                        </label>
                    </div>
                    )}
                />
                ))}
            </div>
            {form.formState.errors.monuments && (
                <p className="text-sm font-medium text-destructive mt-2">{form.formState.errors.monuments.message}</p>
            )}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
            <CardTitle>2. Set Your Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
            <Controller
                control={form.control}
                name="travelMode"
                render={({ field }) => (
                <div>
                    <h4 className="font-semibold mb-2">Travel Mode</h4>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-2">
                    {(["Bus", "Train", "Car", "Flight", "Walking"] as const).map(mode => (
                        <Label key={mode} className={`flex items-center gap-2 p-3 px-4 rounded-md border cursor-pointer transition-colors ${field.value === mode ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-muted/50'}`}>
                        <RadioGroupItem value={mode} id={`travel-${mode}`} className="sr-only"/>
                        {mode === 'Bus' && <Bus />}
                        {mode === 'Train' && <Train />}
                        {mode === 'Car' && <Car />}
                        {mode === 'Flight' && <Plane />}
                        {mode === 'Walking' && <Footprints />}
                        {mode}
                        </Label>
                    ))}
                    </RadioGroup>
                </div>
                )}
            />

            <Controller
                control={form.control}
                name="timeAvailable"
                render={({ field }) => (
                <div>
                    <h4 className="font-semibold mb-2">Time Available</h4>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-2">
                    {(["Half-day", "Full-day", "Multiple days"] as const).map(time => (
                        <Label key={time} className={`flex items-center gap-2 p-3 px-4 rounded-md border cursor-pointer transition-colors ${field.value === time ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-muted/50'}`}>
                        <RadioGroupItem value={time} id={`time-${time}`} className="sr-only"/>
                        {time}
                        </Label>
                    ))}
                    </RadioGroup>
                </div>
                )}
            />
            
            <Controller
                control={form.control}
                name="budgetLevel"
                render={({ field }) => (
                <div>
                    <h4 className="font-semibold mb-2">Budget Level</h4>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-2">
                    {(["Low", "Medium", "High"] as const).map(budget => (
                        <Label key={budget} className={`flex items-center gap-2 p-3 px-4 rounded-md border cursor-pointer transition-colors ${field.value === budget ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-muted/50'}`}>
                        <RadioGroupItem value={budget} id={`budget-${budget}`} className="sr-only"/>
                        {budget}
                        </Label>
                    ))}
                    </RadioGroup>
                </div>
                )}
            />

            <Controller
                control={form.control}
                name="interestType"
                render={({ field }) => (
                <div>
                    <h4 className="font-semibold mb-2">Interest Type</h4>
                    <div className="flex flex-wrap gap-2">
                    {(["History", "Architecture", "Fun Facts", "Photography"] as const).map(interest => (
                        <Label key={interest} className={`flex items-center gap-2 p-3 px-4 rounded-md border cursor-pointer transition-colors ${field.value?.includes(interest) ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-muted/50'}`}>
                        <Checkbox
                            id={`interest-${interest}`}
                            className="sr-only"
                            checked={field.value?.includes(interest)}
                            onCheckedChange={(checked) => {
                            return checked
                                ? field.onChange([...(field.value || []), interest])
                                : field.onChange(
                                field.value?.filter((value) => value !== interest)
                                );
                            }}
                        />
                        {interest === 'History' && <History />}
                        {interest === 'Architecture' && <Landmark />}
                        {interest === 'Fun Facts' && <Star />}
                        {interest === 'Photography' && <Camera />}
                        {interest}
                        </Label>
                    ))}
                    </div>
                </div>
                )}
            />
            </CardContent>
        </Card>

        <div className="text-center">
            <Button size="lg" type="submit" disabled={isLoading}>
            <Bot className="mr-2" /> Generate AI-Powered Itinerary
            </Button>
        </div>
        </form>
    </div>
  );
}
