
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { monuments as allMonuments, type Monument } from "@/lib/monuments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Trophy, Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { MapContainer, TileLayer, Marker, useMapEvents, Polyline } from "react-leaflet";
import type { LatLngExpression, LatLng } from "leaflet";
import L from "leaflet";

// --- Leaflet Icon Setup ---
const userIcon = new L.Icon({
  iconUrl: '/user-pin.svg', // You might need to create this SVG icon
  iconRetinaUrl: '/user-pin.svg',
  iconSize: [35, 45],
  iconAnchor: [17, 45],
  popupAnchor: [0, -45],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  shadowSize: [41, 41]
});

const correctIcon = new L.Icon({
  iconUrl: '/correct-pin.svg', // You might need to create this SVG icon
  iconRetinaUrl: '/correct-pin.svg',
  iconSize: [35, 45],
  iconAnchor: [17, 45],
  popupAnchor: [0, -45],
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  shadowSize: [41, 41]
});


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

// Haversine formula to calculate distance between two lat/lng points
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    0.5 - Math.cos(dLat) / 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    (1 - Math.cos(dLon)) / 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}


// --- Types ---

type Guess = {
  position: LatLng;
  points: number;
  distance: number;
};

// --- Child Components ---

const GameMap = ({
  center,
  guess,
  correctPosition,
  onMapClick,
}: {
  center: LatLngExpression;
  guess: Guess | null;
  correctPosition: LatLng | null;
  onMapClick: (latlng: LatLng) => void;
}) => {
  const MapClickHandler = () => {
    useMapEvents({
      click(e) {
        if (guess) return;
        onMapClick(e.latlng);
      },
    });
    return null;
  };

  return (
    <MapContainer center={center} zoom={5} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler />
      {guess && correctPosition && (
        <>
          <Marker position={guess.position} icon={userIcon} />
          <Marker position={correctPosition} icon={correctIcon}>
            <Target className="w-8 h-8 text-green-500 drop-shadow-lg animate-pulse" />
          </Marker>
          <Polyline positions={[guess.position, correctPosition]} color="white" dashArray="5, 10" />
        </>
      )}
    </MapContainer>
  );
};


// --- Main Game Component ---

export default function MonumentPlacementGame() {
  const [monuments, setMonuments] = useState<Monument[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [isGameOver, setGameOver] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [gameId, setGameId] = useState(0);

  const currentMonument = monuments[currentRound];
  const correctPosition = currentMonument ? { lat: currentMonument.location.lat, lng: currentMonument.location.lng } as LatLng : null;

  // --- Game State Management ---

  const startGame = useCallback(() => {
    setGameId(id => id + 1);
    setMonuments(shuffleArray([...allMonuments]));
    setCurrentRound(0);
    setScore(0);
    setGuess(null);
    setGameOver(false);
  }, []);

  useEffect(() => {
    setIsClient(true);
    startGame();
  }, [startGame]);


  const handleMapClick = (latlng: LatLng) => {
    if (!currentMonument || !correctPosition) return;

    const distance = getDistance(
      latlng.lat, latlng.lng,
      correctPosition.lat, correctPosition.lng
    );

    // Scoring logic: 500km = 0 points, 0km = 1000 points (linear scale)
    const points = Math.max(0, Math.round(1000 - distance * 2));

    setGuess({ position: latlng, points, distance });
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

  if (!isClient || monuments.length === 0) {
    return null; // or a loading state
  }

  const mapCenter: LatLngExpression = [22, 79]; // Center of India

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-2">
            <div className="h-[75vh] w-full rounded-lg overflow-hidden bg-muted">
               <GameMap
                  key={gameId}
                  center={mapCenter}
                  guess={guess}
                  correctPosition={correctPosition}
                  onMapClick={handleMapClick}
                />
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
                            <p className="text-sm text-muted-foreground">Your guess was {guess.distance.toFixed(1)} km away.</p>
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
