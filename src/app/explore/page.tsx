
"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/app-layout";
import { monuments } from "@/lib/monuments";
import MonumentCard from "@/components/monument-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMonuments = monuments.filter((monument) =>
    monument.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="flex-1 space-y-8 p-4 md:p-8 pt-6">
        <div className="text-center animate-fade-in">
          <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">
            Explore the Monuments
          </h1>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Discover the rich cultural heritage of India. Search for a specific site or browse through our curated collection of iconic monuments.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for a monument..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMonuments.map((monument, index) => (
            <div
              key={monument.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'backwards' }}
            >
              <MonumentCard monument={monument} />
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
