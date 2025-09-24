
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench } from "lucide-react";

export default function MonumentPlacementGame() {
  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wrench /> Game Under Maintenance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          The monument placement game is temporarily unavailable as we work on
          improving it. Please check back later!
        </p>
      </CardContent>
    </Card>
  );
}
