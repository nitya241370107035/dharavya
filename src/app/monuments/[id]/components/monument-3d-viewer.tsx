
"use client";

import React, { useState, useEffect, useRef } from "react";
import type { Monument } from "@/lib/monuments";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Download, Expand } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getGuidance } from "@/ai/flows/ar-interaction-guidance";

export default function Monument3DViewer({ monument }: { monument: Monument }) {
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const modelViewerRef = useRef<any>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleInteraction = async (action: string) => {
    const isImmersiveModel = monument.arPlacement === 'wall';

    if (action === "Place in AR" && !isImmersiveModel) {
      if (modelViewerRef.current) {
        modelViewerRef.current.activateAR();
      }
    } else if (action === "View in 360" && isImmersiveModel) {
      if (modelViewerRef.current && modelViewerRef.current.canActivateFullscreen) {
        modelViewerRef.current.activateFullscreen();
      }
    }

    toast({
      title: "Interaction",
      description: `Action: ${action}`,
    });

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
  
  const modelViewerCommonProps = {
    ref: modelViewerRef,
    src: monument.modelPath,
    alt: `A 3D model of ${monument.name}`,
    "camera-controls": true,
    "shadow-intensity": "1",
    style: { width: "100%", height: "100%", position: "absolute" },
    poster: monument.image.url,
  };

  const isImmersiveModel = monument.arPlacement === 'wall';

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-2">
        <div className="relative aspect-video w-full rounded-lg bg-muted overflow-hidden">
          {isClient && (
            <model-viewer
              {...modelViewerCommonProps}
              ar={!isImmersiveModel}
              ar-modes={isImmersiveModel ? undefined : "webxr scene-viewer quick-look"}
              ar-placement={isImmersiveModel ? undefined : "floor"}
            ></model-viewer>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 text-white pointer-events-none">
            <h3 className="font-bold text-lg">{monument.name}</h3>
          </div>
        </div>
        <div className="p-2">
          <p className="text-sm text-muted-foreground mb-4">
            {isImmersiveModel
              ? "This is a 360° model. Enter fullscreen for an immersive experience."
              : "Interact with the 3D model. Use AR to place it in your world."
            }
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {isImmersiveModel ? (
              <Button
                variant="outline"
                onClick={() => handleInteraction("View in 360")}
              >
                <Expand className="mr-2 h-4 w-4" /> View in 360
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => handleInteraction("Place in AR")}
              >
                <Camera className="mr-2 h-4 w-4" /> Place in AR
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => handleInteraction("Download Offline")}
            >
              <Download className="mr-2 h-4 w-4" /> Offline
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
