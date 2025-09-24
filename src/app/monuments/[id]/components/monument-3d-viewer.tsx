
"use client";

import React, { useState, useEffect, useRef } from "react";
import type { Monument } from "@/lib/monuments";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Download, Loader2, Play, Pause, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getGuidance } from "@/ai/flows/ar-interaction-guidance";
import { generateNarrationAndAudio, type NarrationAudioOutput } from "@/ai/flows/narration-audio-flow";

import * as THREE from 'three';
import { ARButton } from 'three/examples/jsm/webxr/ARButton.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';


// Regular model-viewer component for standard 3D objects
const StandardModelViewer = ({ monument, onInteraction, onAudioGuide, narrationState, onResetView }) => {
  const modelViewerRef = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
      setIsClient(true);
  }, []);
  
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

  const handleArClick = async () => {
    if (!modelViewerRef.current) return;
    try {
      await modelViewerRef.current.activateAR();
      onInteraction("Place in AR");
    } catch (error) {
      console.error("Failed to activate AR:", error);
      useToast().toast({
        variant: "destructive",
        title: "AR Not Supported",
        description: "Your device or browser does not support this AR experience.",
      });
    }
  };

  return (
    <>
      <div className="relative aspect-video w-full rounded-lg bg-muted overflow-hidden">
        {isClient && (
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
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 text-white pointer-events-none">
            <h3 className="font-bold text-lg">{monument.name}</h3>
          </div>
      </div>
      <div className="p-2">
        <p className="text-sm text-muted-foreground mb-4">
            Interact with the 3D model. Use AR to place it in your world.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <Button variant="outline" onClick={handleArClick}>
              <Camera className="mr-2 h-4 w-4" /> Place in AR
            </Button>
            
            <Button
              variant="outline"
              onClick={onAudioGuide}
              disabled={narrationState === 'loading'}
            >
              {renderAudioButtonIcon()} {renderAudioButtonText()}
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                useToast().toast({
                  title: "Downloading...",
                  description: "This is a placeholder for the download feature.",
                });
              }}
            >
              <Download className="mr-2 h-4 w-4" /> Offline
            </Button>
        </div>
      </div>
    </>
  );
};


// New Three.js based component for immersive AR
const ImmersiveArViewer = ({ monument, onAudioGuide, narrationState, onResetView }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const mountNode = mountRef.current;
        if (!mountNode) return;

        // --- Basic Three.js setup ---
        const scene = new THREE.Scene();
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(75, mountNode.clientWidth / mountNode.clientHeight, 0.1, 1000);
        cameraRef.current = camera;
        camera.position.set(0, 0, 0.1); // Start slightly forward to see controls

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(mountNode.clientWidth, mountNode.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.xr.enabled = true;
        rendererRef.current = renderer;
        mountNode.appendChild(renderer.domElement);

        // --- AR Button ---
        // This button handles entering and exiting the AR session.
        // { requiredFeatures: [] } is the key to skipping plane detection.
        const arButton = ARButton.createButton(renderer, { requiredFeatures: [] });
        arButton.style.position = 'absolute';
        arButton.style.bottom = '20px';
        arButton.style.right = '20px';
        arButton.style.zIndex = '1000';
        mountNode.appendChild(arButton);
        
        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);

        // --- Controls ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = true;
        controls.enablePan = true;
        controls.target.set(0, 0, 0);
        controlsRef.current = controls;

        // --- DRACO Loader ---
        const dracoLoader = new DRACOLoader();
        // Use a CDN to load the DRACO decoder files
        dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
        dracoLoader.setDecoderConfig({ type: 'js' });

        // --- Load GLB Model ---
        const loader = new GLTFLoader();
        loader.setDRACOLoader(dracoLoader); // Add this line
        loader.load(monument.modelPath, (gltf) => {
            const model = gltf.scene;
            
            // This assumes the model is a sphere that we want to be inside.
            // We flip the materials to be visible from the inside.
            model.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                    child.material.side = THREE.DoubleSide;
                }
            });
            
            // We don't need to position it in front; we are inside it.
            scene.add(model);
        }, undefined, (error) => {
            console.error('An error happened while loading the model:', error);
            toast({
                variant: 'destructive',
                title: 'Model Load Error',
                description: 'Could not load the 3D model for this experience.'
            });
        });

        // --- Animation Loop ---
        const animate = () => {
            renderer.setAnimationLoop(() => {
                controls.update();
                renderer.render(scene, camera);
            });
        };
        animate();

        // --- Handle Resize ---
        const handleResize = () => {
            if (mountNode && cameraRef.current && rendererRef.current) {
                const width = mountNode.clientWidth;
                const height = mountNode.clientHeight;
                cameraRef.current.aspect = width / height;
                cameraRef.current.updateProjectionMatrix();
                rendererRef.current.setSize(width, height);
            }
        };
        window.addEventListener('resize', handleResize);

        // --- Cleanup ---
        return () => {
            window.removeEventListener('resize', handleResize);
            if (renderer.xr.isPresenting) {
                renderer.xr.getSession()?.end();
            }
            if (arButton.parentNode === mountNode) {
                mountNode.removeChild(arButton);
            }
            mountNode.removeChild(renderer.domElement);
            renderer.dispose();
            controls.dispose();
        };

    }, [monument.modelPath, toast]);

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

    const handleReset = () => {
        if (cameraRef.current && controlsRef.current) {
            cameraRef.current.position.set(0, 0, 0.1);
            controlsRef.current.target.set(0, 0, 0);
            controlsRef.current.update();
        }
    }

    return (
        <>
            <div ref={mountRef} className="relative aspect-video w-full rounded-lg bg-muted overflow-hidden">
                {/* The Three.js scene will be mounted here */}
                 <div className="absolute top-4 right-4 z-10">
                    <Button size="icon" variant="outline" onClick={handleReset}>
                        <RotateCcw className="h-5 w-5" />
                    </Button>
                </div>
            </div>
             <div className="p-2">
                <p className="text-sm text-muted-foreground mb-4">
                  This is an immersive 360° model. Click the 'Start AR' button to step inside this virtual space.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {/* The AR button is added dynamically by Three.js */}
                    <Button
                        variant="outline"
                        onClick={onAudioGuide}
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
        </>
    );
};



export default function Monument3DViewer({ monument }: { monument: Monument }) {
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [narration, setNarration] = useState<NarrationAudioOutput | null>(null);
  const [narrationState, setNarrationState] = useState<"idle" | "loading" | "playing" | "paused" | "ended">("idle");
  const [isImmersive] = useState(monument.arPlacement === 'wall');

  useEffect(() => {
    // Cleanup audio on component unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleInteraction = async (action: string) => {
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
    if (narrationState === "paused" && audioRef.current) {
      audioRef.current.play();
      setNarrationState("playing");
      return;
    }
    
    if (narrationState === 'playing' && audioRef.current) {
        audioRef.current.pause();
        setNarrationState('paused');
        return;
    }

    if (narrationState === 'ended' && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        setNarrationState('playing');
        return;
    }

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

            newAudio.onended = () => setNarrationState("ended");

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

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-2">
        {isImmersive ? (
          <ImmersiveArViewer 
            monument={monument} 
            onAudioGuide={handleAudioGuide}
            narrationState={narrationState}
            onResetView={() => {}} // Reset is handled internally now
          />
        ) : (
          <StandardModelViewer
            monument={monument}
            onInteraction={handleInteraction}
            onAudioGuide={handleAudioGuide}
            narrationState={narrationState}
            onResetView={() => {}} // No reset for standard view yet
          />
        )}
      </CardContent>
    </Card>
  );
}
