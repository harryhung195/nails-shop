
import type { LucideIcon } from 'lucide-react';

export interface Salon {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  location: string;
  services: string[];
  distance: string;
  imageUrl: string;
  imageHint: string;
}

export type BusinessType = 'Nail Salons' | 'Hair Salons' | 'Beauty Salons' | 'Barbershops' | 'Massage' | 'Spas';

export interface BusinessTypeDef {
  name: BusinessType;
  icon: LucideIcon;
}

export type SortBy = 'popular' | 'rating' | 'distance';
