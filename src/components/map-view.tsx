"use client";

import Image from "next/image";
import { MapPin, X } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { salons } from "@/lib/data";

interface MapViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function MapView({ open, onOpenChange }: MapViewProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>Salons in Sunshine North</DialogTitle>
        </DialogHeader>
        <div className="flex-1 relative">
          <Image
            src="https://picsum.photos/seed/map/1280/720"
            alt="Map of salons"
            fill
            className="object-cover"
            data-ai-hint="city map"
          />
          {salons.map((salon) => (
             <div key={salon.id} className="absolute" style={{ top: `${Math.random() * 80 + 10}%`, left: `${Math.random() * 80 + 10}%`}}>
                <div className="relative group">
                    <MapPin className="h-8 w-8 text-primary fill-primary/50" />
                    <div className="absolute bottom-full mb-2 w-48 bg-white p-2 rounded-lg shadow-lg text-sm hidden group-hover:block">
                        <h4 className="font-bold">{salon.name}</h4>
                        <p className="text-muted-foreground">{salon.location}</p>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
