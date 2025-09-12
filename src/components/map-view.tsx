"use client";

import {
  GoogleMap,
  useJsApiLoader,
  MarkerF,
  InfoWindow,
} from '@react-google-maps/api';
import { useState } from 'react';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { salons } from '@/lib/data';
import type { Salon } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

interface MapViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const containerStyle = {
  width: '100%',
  height: '100%',
};

// Melbourne, AU
const center = {
  lat: -37.8136,
  lng: 144.9631,
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
};

export default function MapView({ open, onOpenChange }: MapViewProps) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  });

  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(null);

  const markers = [
    { lat: -37.773, lng: 144.8942, id: '1' }, // Sunshine North
    { lat: -37.765, lng: 144.885, id: '2' }, // Sunshine North
    { lat: -37.8136, lng: 144.9631, id: '3' }, // Melbourne
    { lat: -37.815, lng: 144.97, id: '4' }, // Melbourne
    { lat: -37.77, lng: 144.88, id: '5' }, // Sunshine North
    { lat: -37.805, lng: 144.95, id: '6' }, // Melbourne
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>Salons in Sunshine North</DialogTitle>
        </DialogHeader>
        <div className="flex-1 relative">
          {!isLoaded ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={12}
              options={mapOptions}
            >
              {markers.map((marker) => {
                const salon = salons.find((s) => s.id === marker.id);
                if (!salon) return null;
                return (
                  <MarkerF
                    key={salon.id}
                    position={{ lat: marker.lat, lng: marker.lng }}
                    onClick={() => setSelectedSalon(salon)}
                  />
                );
              })}

              {selectedSalon && (
                <InfoWindow
                  position={{
                    lat: markers.find(m => m.id === selectedSalon.id)!.lat,
                    lng: markers.find(m => m.id === selectedSalon.id)!.lng,
                  }}
                  onCloseClick={() => setSelectedSalon(null)}
                >
                  <div className="p-1">
                    <h4 className="font-bold">{selectedSalon.name}</h4>
                    <p className="text-muted-foreground text-sm">
                      {selectedSalon.location}
                    </p>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
