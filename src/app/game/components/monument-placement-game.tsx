"use client";

import React, { useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { monuments, type Monument } from "@/lib/monuments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

// Game config
const LEVELS_PER_ROUND = 5;
const INDIA_CENTER = { lat: 22.3511148, lng: 78.6677428 };
const INDIA_BOUNDS = {
  north: 37.1,
  south: 6.0,
  west: 68.1,
  east: 97.4,
};

// Distance + scoring helpers
function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

function scoreFromDistance(distanceKm: number) {
  // Perfect = 1000pts, -1 per km, floor at 0
  return Math.max(0, Math.round(1000 - distanceKm));
}

export default function MonumentPlacementGame() {
  // Maps loader
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    id: "google-map-script",
  });

  // Round/level state
  const [round, setRound] = useState(1);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);

  // Pick the current monument deterministically per (round, level)
  const current: Monument = useMemo(() => {
    const idx = ((round - 1) * LEVELS_PER_ROUND + (level - 1)) % monuments.length;
    return monuments[idx];
  }, [round, level]);

  // Guess state (for showing markers and results)
  const [guess, setGuess] = useState<{ lat: number; lng: number } | null>(null);
  const [result, setResult] = useState<{
    distanceKm: number;
    points: number;
  } | null>(null);

  const handleMapClick = useCallback((e: google.maps.MapMouseEvent) => {
    if (result) return; // Don't allow new guesses until 'Next' is clicked
    if (!e.latLng) return;
    const guessed = { lat: e.latLng.lat(), lng: e.latLng.lng() };
    setGuess(guessed);
    const actual = { lat: current.location.lat, lng: current.location.lng };
    const distanceKm = haversineKm(guessed, actual);
    const points = scoreFromDistance(distanceKm);
    setScore((s) => s + points);
    setResult({ distanceKm, points });
  }, [current, result]);

  const nextLevel = () => {
    setGuess(null);
    setResult(null);
    if (level < LEVELS_PER_ROUND) {
      setLevel((l) => l + 1);
    } else {
      setLevel(1);
      setRound((r) => r + 1);
    }
  };

  const resetGame = () => {
    setRound(1);
    setLevel(1);
    setScore(0);
    setGuess(null);
    setResult(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Map (large) */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                Round {round}, Level {level}: Find {current.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="w-full h-[520px] rounded-lg overflow-hidden border bg-muted">
                {isLoaded ? (
                  <GoogleMap
                    mapContainerStyle={{ width: "100%", height: "100%" }}
                    options={{
                      disableDefaultUI: true,
                      clickableIcons: false,
                      gestureHandling: "greedy",
                      restriction: { latLngBounds: INDIA_BOUNDS, strictBounds: false },
                      streetViewControl: false,
                      mapId: 'dharavya_game_map' // Optional: for custom map styling
                    }}
                    center={INDIA_CENTER}
                    zoom={4.5}
                    onClick={handleMapClick}
                  >
                    {guess && <Marker position={guess} label={{ text: "You", className: "font-bold text-white" }} />}
                    {result && <Marker position={{ lat: current.location.lat, lng: current.location.lng }} label={{ text: "Actual", className: "font-bold text-white" }} />}
                  </GoogleMap>
                ) : (
                  <div className="w-full h-full grid place-items-center text-sm text-muted-foreground">Loading map…</div>
                )}
              </div>

              {result && (
                <div className="p-4 bg-muted/50 rounded-lg animate-fade-in space-y-3">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                        <div>
                            <div className="text-sm text-muted-foreground">Distance</div>
                            <div className="text-lg font-bold">{Math.round(result.distanceKm).toLocaleString()} km</div>
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground">Points</div>
                            <div className="text-lg font-bold text-primary">+{result.points}</div>
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-center justify-center gap-2">
                           <Button onClick={nextLevel} className="w-full">Next Level</Button>
                        </div>
                    </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Small image prompt and score */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Monument</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden">
                <Image
                  src={current.image.url}
                  alt={current.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-sm text-muted-foreground pt-2">Where is this monument?</div>
              <div className="font-medium text-lg">{current.name}</div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
                <CardTitle>Total Score</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
                <div className="text-4xl font-bold text-primary">{score.toLocaleString()}</div>
                <Button variant="outline" size="icon" onClick={resetGame}>
                <RefreshCw className="h-4 w-4" />
                </Button>
            </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
