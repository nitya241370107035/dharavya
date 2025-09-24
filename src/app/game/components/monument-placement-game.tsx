
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import { monuments as allMonuments, type Monument } from "@/lib/monuments";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Trophy, MapPin, Target } from "lucide-react";
import { cn, } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";


// --- Helper Functions ---

// Shuffle array to randomize monument order
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

// Convert lat/lng to pixel coordinates (approximated for India map)
// Note: This is a simplified linear mapping and not a proper projection.
// It assumes the provided map image covers these lat/lng bounds.
const MAP_BOUNDS = {
    lat: { min: 8, max: 37 }, // Approx lat range for India
    lng: { min: 68, max: 98 }, // Approx lng range for India
};
const latLngToPercent = (lat: number, lng: number) => {
    const y = 100 - ((lat - MAP_BOUNDS.lat.min) / (MAP_BOUNDS.lat.max - MAP_BOUNDS.lat.min)) * 100;
    const x = ((lng - MAP_BOUNDS.lng.min) / (MAP_BOUNDS.lng.max - MAP_BOUNDS.lng.min)) * 100;
    return { x, y };
};


// --- Types ---

type Guess = {
  position: { x: number; y: number };
  points: number;
  distance: number;
};

// --- Component ---

export default function MonumentPlacementGame() {
  const [monuments, setMonuments] = useState<Monument[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [isGameOver, setGameOver] = useState(false);

  const mapInfo = useMemo(() => PlaceHolderImages.find(p => p.id === 'map-india'), []);
  const currentMonument = monuments[currentRound];
  const correctPosition = currentMonument ? latLngToPercent(currentMonument.location.lat, currentMonument.location.lng) : null;

  // --- Game State Management ---

  const startGame = useCallback(() => {
    setMonuments(shuffleArray([...allMonuments]));
    setCurrentRound(0);
    setScore(0);
    setGuess(null);
    setGameOver(false);
  }, []);

  useEffect(() => {
    startGame();
  }, [startGame]);


  // --- Event Handlers ---

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (guess || !currentMonument) return; // Don't allow new guess in the same round

    const mapRect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - mapRect.left) / mapRect.width) * 100;
    const y = ((e.clientY - mapRect.top) / mapRect.height) * 100;

    const dx = x - correctPosition!.x;
    const dy = y - correctPosition!.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Scoring logic: closer is better. Max points = 100.
    const points = Math.max(0, Math.round(100 - distance * 5));

    setGuess({ position: { x, y }, points, distance });
    setScore(s => s + points);
  };
  
  const handleNextRound = () => {
    if (currentRound < monuments.length - 1) {
      setCurrentRound(r => r + 1);
      setGuess(null);
    } else {
      setGameOver(true);
    }
  }

  // --- Render Logic ---

  if (monuments.length === 0) {
    return null; // or a loading state
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-2">
            <div
              className={cn("relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-muted", !guess && "cursor-crosshair")}
              onClick={handleMapClick}
            >
              {mapInfo && <Image src={mapInfo.imageUrl} alt="Satellite map of India" fill className="object-cover" data-ai-hint={mapInfo.imageHint} />}
              
              {/* Display user's guess */}
              {guess && (
                 <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={{ left: `${guess.position.x}%`, top: `${guess.position.y}%` }}>
                    <MapPin className={cn("w-8 h-8 drop-shadow-lg", guess.points > 0 ? 'text-blue-500' : 'text-red-600')} />
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-background/80 text-foreground text-xs px-2 py-1 rounded-md">Your Guess</span>
                 </div>
              )}
              
               {/* Display correct answer after guess */}
              {guess && correctPosition && (
                 <>
                    <div className="absolute transform -translate-x-1/2 -translate-y-1/2" style={{ left: `${correctPosition.x}%`, top: `${correctPosition.y}%` }}>
                        <Target className="w-8 h-8 text-green-500 drop-shadow-lg animate-pulse" />
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-background/80 text-foreground text-xs px-2 py-1 rounded-md">Correct</span>
                    </div>
                     {/* Line connecting guess and answer */}
                    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
                        <line 
                            x1={`${guess.position.x}%`} y1={`${guess.position.y}%`}
                            x2={`${correctPosition.x}%`} y2={`${correctPosition.y}%`}
                            stroke="rgba(255, 255, 255, 0.7)"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                        />
                    </svg>
                 </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Score: {score}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Round {currentRound + 1} of {monuments.length}</p>
                <Progress value={((currentRound + 1) / monuments.length) * 100} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Find this Monument</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            {isGameOver ? (
                <div className="space-y-4">
                     <Trophy className="w-16 h-16 text-amber-400 mx-auto"/>
                     <h3 className="text-2xl font-bold">Game Over!</h3>
                     <p className="text-muted-foreground">Your final score is:</p>
                     <p className="text-4xl font-bold text-primary">{score}</p>
                     <Button onClick={startGame}>
                        <RefreshCw className="mr-2" />
                        Play Again
                    </Button>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="w-full aspect-video rounded-lg overflow-hidden relative shadow-md bg-muted">
                        <Image src={currentMonument.image.url} alt={currentMonument.name} fill className="object-cover" />
                    </div>
                    <h3 className="text-xl font-headline">{currentMonument.name}</h3>
                    
                    {guess ? (
                        <div className="p-4 bg-muted/50 rounded-lg text-center space-y-3">
                            <p className="text-lg font-bold">You scored {guess.points} points!</p>
                            <p className="text-sm text-muted-foreground">Your guess was {guess.distance.toFixed(1)} units away.</p>
                            <Button onClick={handleNextRound} className="w-full">
                                {currentRound === monuments.length - 1 ? 'Finish Game' : 'Next Round'}
                            </Button>
                        </div>
                    ) : (
                       <p className="text-muted-foreground">Click on the map to guess its location.</p>
                    )}
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
