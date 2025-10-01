
"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getDirections } from "@/ai/flows/directions-flow";
import { DirectionsInputSchema, type DirectionsInput, type DirectionsOutput } from "@/ai/flows/directions-types";
import { monuments } from "@/lib/monuments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  MapPin, Waypoints, Bot, Footprints, Car, TramFront, Loader2, Plane
} from "lucide-react";
import DirectionsDisplay from "./directions-display";

export default function DirectionsHome() {
  const { toast } = useToast();
  const [directionsResult, setDirectionsResult] = React.useState<DirectionsOutput | null>(null);
  const [directionsInput, setDirectionsInput] = React.useState<DirectionsInput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<DirectionsInput>({
    resolver: zodResolver(DirectionsInputSchema),
    defaultValues: {
      startLocation: "Current Location",
      destinationMonument: monuments[0].name,
      travelMode: "Driving",
    },
  });

  const onSubmit = async (data: DirectionsInput) => {
    setIsLoading(true);
    setDirectionsResult(null);
    setDirectionsInput(null);
    try {
      const result = await getDirections(data);
      setDirectionsInput(data);
      setDirectionsResult(result);
    } catch (error) {
      console.error("Failed to generate directions:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate directions. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setDirectionsResult(null);
    setDirectionsInput(null);
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <h2 className="text-xl font-semibold">Calculating your route...</h2>
        <p className="text-muted-foreground">Our AI is finding the best path for your journey.</p>
      </div>
    )
  }

  if (directionsResult && directionsInput) {
    return <DirectionsDisplay directionsResult={directionsResult} directionsInput={directionsInput} onReset={handleReset} />;
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Plan Your Route</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="startLocation">From</Label>
            <div className="flex items-center gap-2">
                <MapPin className="text-muted-foreground" />
                <Input id="startLocation" {...form.register("startLocation")} placeholder="Enter start location or use current" />
            </div>
             {form.formState.errors.startLocation && (
                <p className="text-sm font-medium text-destructive">{form.formState.errors.startLocation.message}</p>
            )}
          </div>
          
           <div className="space-y-2">
            <Label>To</Label>
             <Controller
                name="destinationMonument"
                control={form.control}
                render={({ field }) => (
                    <div className="flex items-center gap-2">
                        <Waypoints className="text-muted-foreground" />
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a monument" />
                            </SelectTrigger>
                            <SelectContent>
                                {monuments.map(monument => (
                                    <SelectItem key={monument.id} value={monument.name}>{monument.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
             />
             {form.formState.errors.destinationMonument && (
                <p className="text-sm font-medium text-destructive">{form.formState.errors.destinationMonument.message}</p>
            )}
          </div>

          <Controller
            control={form.control}
            name="travelMode"
            render={({ field }) => (
              <div>
                <h4 className="font-semibold mb-2 text-sm">Travel Mode</h4>
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-2">
                  {(["Walking", "Driving", "Public Transport", "Flight"] as const).map(mode => (
                    <Label key={mode} className={`flex items-center gap-2 p-3 px-4 rounded-md border cursor-pointer transition-colors ${field.value === mode ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent hover:bg-muted/50'}`}>
                      <RadioGroupItem value={mode} id={`travel-${mode}`} className="sr-only"/>
                      {mode === 'Walking' && <Footprints />}
                      {mode === 'Driving' && <Car />}
                      {mode === 'Public Transport' && <TramFront />}
                      {mode === 'Flight' && <Plane />}
                      {mode}
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            )}
          />
        </CardContent>
      </Card>

      <div className="text-center">
        <Button size="lg" type="submit" disabled={isLoading}>
          <Bot className="mr-2" /> Get AI-Powered Directions
        </Button>
      </div>
    </form>
  );
}
