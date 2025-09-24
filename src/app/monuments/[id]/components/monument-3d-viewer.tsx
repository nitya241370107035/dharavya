
"use client";

import React, { useState, useEffect, useRef } from "react";
import type { Monument } from "@/lib/monuments";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Download, Loader2, Play, Pause, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getGuidance } from "@/ai/flows/ar-interaction-guidance";
import { generateNarrationAndAudio, type NarrationAudioOutput } from "@/ai/flows/narration-audio-flow";

export default function Monument3DViewer({ monument }: { monument: Monument }) {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const modelViewerRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isArSessionActive, setArSessionActive] = useState(false);
  const [narration, setNarration] = useState<NarrationAudioOutput | null>(null);
  const [narrationState, setNarrationState] = useState<"idle" | "loading" | "playing" | "paused" | "ended">("idle");

  useEffect(() => {
    setIsClient(true);
    // Cleanup audio on component unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const modelViewer = modelViewerRef.current;

    const handleArStatus = (event: any) => {
      setArSessionActive(event.detail.status === "session-started");
    };

    if (modelViewer) {
      modelViewer.addEventListener("ar-status", handleArStatus);
      return () => {
        modelViewer.removeEventListener("ar-status", handleArStatus);
      };
    }
  }, [isClient, modelViewerRef]);

  const handleInteraction = async (action: string) => {
    if (!modelViewerRef.current) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "3D model is not ready yet.",
      });
      return;
    }

    if (action === "Place in AR") {
      try {
        await modelViewerRef.current.activateAR();
      } catch (error) {
        console.error("Failed to activate AR:", error);
        toast({
          variant: "destructive",
          title: "AR Not Supported",
          description: "Your device or browser does not support this AR experience.",
        });
      }
    }

    try {
      const guidance = await getGuidance({
        userAction: action,
        monumentName: monument.name,
        language: "en",
      });
      toast({
        title: "AI Guide",
        description: guidance.guidanceText,
      });
    } catch (error) {
      console.error("Failed to get guidance:", error);
    }
  };
  
  const handleAudioGuide = async () => {
    // If we are currently paused, just resume.
    if (narrationState === "paused" && audioRef.current) {
      audioRef.current.play();
      setNarrationState("playing");
      return;
    }
    
    // If already playing, pause it.
    if (narrationState === 'playing' && audioRef.current) {
        audioRef.current.pause();
        setNarrationState('paused');
        return;
    }

    // If ended, play from the start.
    if (narrationState === 'ended' && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        setNarrationState('playing');
        return;
    }

    // If idle (or for some reason narration isn't loaded), generate and play.
    if (narrationState === 'idle' || !narration) {
        setNarrationState("loading");
        try {
            const result = await generateNarrationAndAudio({
                name: monument.name,
                history: monument.history,
                architecture: monument.architecture,
                funFacts: monument.funFacts,
            });
            setNarration(result);

            if (audioRef.current) {
              audioRef.current.pause();
            }
            
            const newAudio = new Audio(result.audio);
            audioRef.current = newAudio;

            newAudio.play();
            setNarrationState("playing");

            newAudio.onended = () => {
                setNarrationState("ended");
            };

        } catch (error) {
            console.error("Could not generate voice narration:", error);
            toast({
                variant: "destructive",
                title: "Audio Guide Error",
                description: "Could not generate voice narration. Please try again.",
            });
            setNarrationState("idle");
        }
    }
  };

  const handleResetView = () => {
    if (modelViewerRef.current) {
      modelViewerRef.current.cameraOrbit = "0deg 75deg 2m";
      modelViewerRef.current.cameraTarget = "auto auto auto";
    }
  }

  const renderAudioButtonIcon = () => {
    switch (narrationState) {
        case 'loading': return <Loader2 className="mr-2 h-4 w-4 animate-spin" />;
        case 'playing': return <Pause className="mr-2 h-4 w-4" />;
        case 'paused': return <Play className="mr-2 h-4 w-4" />;
        case 'ended': return <Play className="mr-2 h-4 w-4" />;
        default: return <Play className="mr-2 h-4 w-4" />;
    }
  }

  const renderAudioButtonText = () => {
    switch (narrationState) {
        case 'loading': return 'Generating...';
        case 'playing': return 'Pause Guide';
        case 'paused': return 'Resume Guide';
        case 'ended': return 'Play Again';
        default: return 'Audio Guide';
    }
  }

  const isImmersiveModel = monument.arPlacement === 'wall';

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-2">
        <div className="relative aspect-video w-full rounded-lg bg-muted overflow-hidden">
          {isClient && (
            isImmersiveModel ? (
                 <model-viewer
                    ref={modelViewerRef}
                    src={monument.modelPath}
                    alt={`A 3D model of ${monument.name}`}
                    camera-controls
                    ar
                    ar-modes="webxr"
                    ar-placement="wall" 
                    ar-scale="fixed"
                    shadow-intensity="1"
                    style={{ width: "100%", height: "100%", position: "absolute" }}
                    poster={monument.image.url}
                ></model-viewer>
            ) : (
                 <model-viewer
                    ref={modelViewerRef}
                    src={monument.modelPath}
                    alt={`A 3D model of ${monument.name}`}
                    camera-controls
                    ar
                    ar-modes="webxr scene-viewer quick-look"
                    ar-placement="floor"
                    shadow-intensity="1"
                    style={{ width: "100%", height: "100%", position: "absolute" }}
                    poster={monument.image.url}
                ></model-viewer>
            )
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 text-white pointer-events-none">
            <h3 className="font-bold text-lg">{monument.name}</h3>
          </div>
           {isArSessionActive && isImmersiveModel && (
            <div className="absolute top-4 right-4">
              <Button size="icon" variant="outline" onClick={handleResetView}>
                <RotateCcw className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
        <div className="p-2">
          <p className="text-sm text-muted-foreground mb-4">
            {isImmersiveModel
              ? "This is an immersive 360° model. Use AR to step inside this virtual space."
              : "Interact with the 3D model. Use AR to place it in your world."
            }
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <Button
              variant="outline"
              onClick={() => handleInteraction("Place in AR")}
            >
              <Camera className="mr-2 h-4 w-4" /> Place in AR
            </Button>
            
            <Button
              variant="outline"
              onClick={handleAudioGuide}
              disabled={narrationState === 'loading'}
            >
              {renderAudioButtonIcon()} {renderAudioButtonText()}
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                toast({
                  title: "Downloading...",
                  description: "This is a placeholder for the download feature.",
                });
              }}
            >
              <Download className="mr-2 h-4 w-4" /> Offline
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
