"use client";

import React, { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { monuments, type Monument } from "@/lib/monuments";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

type PlacedMonument = {
  monument: Monument;
  position: { x: number; y: number };
  isCorrect: boolean | null;
};

type LeaderboardEntry = {
  name: string;
  score: number;
};

const dummyLeaderboard: LeaderboardEntry[] = [
  { name: "Explorer1", score: 400 },
  { name: "HistoryBuff", score: 350 },
  { name: "Archy", score: 300 },
  { name: "Wanderer", score: 200 },
];

export default function MonumentPlacementGame() {
  const [unplacedMonuments, setUnplacedMonuments] = useState<Monument[]>(monuments);
  const [placedMonuments, setPlacedMonuments] = useState<PlacedMonument[]>([]);
  const [score, setScore] = useState(0);

  const mapInfo = useMemo(() => PlaceHolderImages.find(p => p.id === 'map-india'), []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const monumentId = e.dataTransfer.getData("monumentId");
    const monument = monuments.find((m) => m.id === monumentId);
    if (!monument) return;

    const mapRect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - mapRect.left) / mapRect.width) * 100;
    const y = ((e.clientY - mapRect.top) / mapRect.height) * 100;
    
    // Simplified accuracy check (not geographically accurate)
    const isCorrect = Math.random() > 0.3; // 70% chance of being correct for demo
    
    if (isCorrect) {
      setScore(s => s + 100);
    }

    setPlacedMonuments((prev) => [...prev, { monument, position: { x, y }, isCorrect }]);
    setUnplacedMonuments((prev) => prev.filter((m) => m.id !== monumentId));
  }, []);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, monumentId: string) => {
    e.dataTransfer.setData("monumentId", monumentId);
  };
  
  const resetGame = () => {
    setUnplacedMonuments(monuments);
    setPlacedMonuments([]);
    setScore(0);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-2">
            <div
              className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-muted"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              {mapInfo && <Image src={mapInfo.imageUrl} alt="Map of India" fill className="object-cover" data-ai-hint={mapInfo.imageHint} />}
              {placedMonuments.map(({ monument, position, isCorrect }) => (
                <div
                  key={monument.id}
                  className={cn(
                    "absolute w-12 h-12 rounded-full transform -translate-x-1/2 -translate-y-1/2 overflow-hidden border-4 shadow-lg",
                    isCorrect === true && "border-green-500",
                    isCorrect === false && "border-red-500",
                    isCorrect === null && "border-primary"
                  )}
                  style={{ left: `${position.x}%`, top: `${position.y}%` }}
                >
                  <Image src={monument.image.url} alt={monument.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Your Score</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-4xl font-bold text-primary">{score}</div>
            <Button variant="outline" size="icon" onClick={resetGame}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monuments</CardTitle>
          </CardHeader>
          <CardContent>
            {unplacedMonuments.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                {unplacedMonuments.map((monument) => (
                    <div
                    key={monument.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, monument.id)}
                    className="flex flex-col items-center gap-2 cursor-grab active:cursor-grabbing"
                    >
                    <div className="w-16 h-16 rounded-lg overflow-hidden relative shadow-md">
                        <Image src={monument.image.url} alt={monument.name} fill className="object-cover" />
                    </div>
                    <p className="text-xs text-center text-muted-foreground">{monument.name}</p>
                    </div>
                ))}
                </div>
            ) : (
                <div className="text-center text-muted-foreground p-4">
                    <p>All monuments placed!</p>
                    <p className="font-bold text-lg">Final Score: {score}</p>
                </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Trophy className="text-amber-500"/>
                    Leaderboard
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rank</TableHead>
                            <TableHead>Player</TableHead>
                            <TableHead className="text-right">Score</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {dummyLeaderboard.map((player, index) => (
                            <TableRow key={player.name}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{player.name}</TableCell>
                                <TableCell className="text-right">{player.score}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
