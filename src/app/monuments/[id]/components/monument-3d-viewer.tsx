"use client";

import React, { Suspense, useState, useEffect } from "react";
import type { Monument } from "@/lib/monuments";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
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
import { Skeleton } from "@/components/ui/skeleton";

function Model({ path }: { path: string }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} />;
}

export default function Monument3DViewer({
  monument,
}: {
  monument: Monument;
}) {
  const { toast } = useToast();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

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
           <Suspense fallback={<Skeleton className="w-full h-full" />}>
            {isMounted && (
               <Canvas
                  shadows
                  dpr={[1, 2]}
                  camera={{ fov: 50, position: [0, 1, 5] }}
                >
                <Stage environment="city" intensity={0.6}>
                    <Model path={monument.modelPath} />
                </Stage>
                <OrbitControls autoRotate />
              </Canvas>
            )}
          </Suspense>

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 text-white pointer-events-none">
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
