"use client";

import React from "react";
import type { Monument } from "@/lib/monuments";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Move3d,
  RotateCcw,
  Scale,
  Camera,
  Download,
  Share2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getGuidance } from "@/ai/flows/ar-interaction-guidance";

export default function Monument3DViewer({
  monument,
}: {
  monument: Monument;
}) {
  const { toast } = useToast();

  const handleInteraction = async (action: string) => {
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
      console.error("Failed to get AR guidance:", error);
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-2">
        <div className="relative aspect-video w-full rounded-lg bg-muted overflow-hidden flex items-center justify-center">
          {/* 
            This is a placeholder for a 3D model viewer. 
            To implement a full 3D viewer, you would use a library like @react-three/fiber and @react-three/drei.
            For now, we're showing the model file name to indicate it's loaded.
          */}
          <div className="text-center text-muted-foreground">
            <p>3D Model:</p>
            <p className="font-mono text-sm">{monument.modelPlaceholder}</p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="font-bold text-lg">{monument.name}</h3>
            <p className="text-sm">3D Model View</p>
          </div>
        </div>
        <div className="p-2">
          <p className="text-sm text-muted-foreground mb-4">
            Interact with the 3D model. For the full experience, use our mobile
            app to place it in your world with Augmented Reality.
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
              onClick={() => handleInteraction("Rotate")}
            >
              <RotateCcw className="mr-2 h-4 w-4" /> Rotate
            </Button>
            <Button variant="outline" onClick={() => handleInteraction("Scale")}>
              <Scale className="mr-2 h-4 w-4" /> Scale
            </Button>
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
